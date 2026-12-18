import gsap from 'gsap';
import {
  PREVIEW_PEEK_FILTER,
  PREVIEW_PEEK_HEIGHT_RATIO,
  PREVIEW_PEEK_OPACITY,
  PREVIEW_PHOTO_RADIUS,
  PREVIEW_SWAP_DURATION,
} from '../../config/gallery';

type Frame = { x: number; y: number; width: number; height: number };
type PreviewFrame = Frame & { peekWidth: number };
type Direction = -1 | 1;

const SPEED_PEAK = 0.5;
const HANDOFF_OVERLAP = 0.3;
const NEUTRAL_PEEK_FILTER = 'blur(0px) brightness(1) saturate(1)';

function centerX(frame: Frame): number {
  return frame.x + frame.width / 2;
}

function peekFrame(frame: PreviewFrame, side: Direction): Frame {
  const width = frame.peekWidth;
  const height = frame.height * PREVIEW_PEEK_HEIGHT_RATIO;
  return {
    x: side === 1 ? frame.x + frame.width : frame.x - width,
    y: frame.y + (frame.height - height) / 2,
    width,
    height,
  };
}

function peekCorners(side: Direction): string {
  const radius = PREVIEW_PHOTO_RADIUS;
  return side === 1 ? `0px ${radius}px ${radius}px 0px` : `${radius}px 0px 0px ${radius}px`;
}

function sizePose(image: Frame, visible: Frame) {
  return {
    y: visible.y + (visible.height - image.height) / 2,
    scale: visible.height / image.height,
  };
}

function cropInset(visibleWidth: number, scaledWidth: number): number {
  return Math.max(0, (1 - visibleWidth / scaledWidth) * 50);
}

function cropPose(image: Frame, visible: Frame, side?: Direction) {
  // Reveal a centered crop of the uniformly scaled photo, rather than
  // stretching it to the width of a peek.
  const scale = visible.height / image.height;
  const radius = PREVIEW_PHOTO_RADIUS / scale;
  return {
    '--gp-swap-inset': `${cropInset(visible.width, image.width * scale)}%`,
    '--gp-swap-left-radius': `${side === 1 ? 0 : radius}px`,
    '--gp-swap-right-radius': `${side === -1 ? 0 : radius}px`,
  };
}

interface SwapOptions {
  from: PreviewFrame;
  to: PreviewFrame;
  direction: Direction;
  incoming: HTMLImageElement;
  outgoing: HTMLImageElement;
  oldPeek?: HTMLImageElement;
  replacementPeek?: HTMLImageElement;
  followingPeek?: HTMLImageElement;
  isJump: boolean;
  onComplete: () => void;
}

export function createPreviewSwap({
  from, to, direction, incoming, outgoing, oldPeek, replacementPeek, followingPeek,
  isJump, onComplete,
}: SwapOptions) {
  const exitSide = direction === 1 ? -1 : 1;
  const enteringPeek = peekFrame(from, direction);
  const landingPeek = peekFrame(to, exitSide);
  const incomingStartX = centerX(enteringPeek) - to.width / 2;
  const outgoingEndX = centerX(landingPeek) - from.width / 2;
  // Quadratic easing keeps acceleration constant in each half; pixel rates scale with travel distance.
  const slideEase = gsap.parseEase('power1.inOut');
  const handoffTime = PREVIEW_SWAP_DURATION * SPEED_PEAK;
  const remainingTime = PREVIEW_SWAP_DURATION - handoffTime;
  const incomingProgress = slideEase(SPEED_PEAK);
  const incomingCenter = centerX(enteringPeek) + (to.x - incomingStartX) * incomingProgress;
  const outgoingCenter = centerX(from) + (outgoingEndX - from.x) * incomingProgress;
  const outgoingWidth = from.width * (1 + (landingPeek.height / from.height - 1) * SPEED_PEAK);
  const scaledIncomingWidth = to.width * (enteringPeek.height / to.height + (1 - enteringPeek.height / to.height) * SPEED_PEAK);
  const incomingWidthAtHandoff = 2 * (direction * (incomingCenter - outgoingCenter) - outgoingWidth * (0.5 - HANDOFF_OVERLAP));

  // Aim for 30% overlap at the midpoint by adjusting the crop, not the slide.
  const startInset = cropInset(enteringPeek.width, to.width * enteringPeek.height / to.height);
  const revealAtHandoff = 1 - cropInset(incomingWidthAtHandoff, scaledIncomingWidth) / startInset;
  const cropBias = revealAtHandoff > 0 && revealAtHandoff < 1
    ? incomingProgress * (1 - revealAtHandoff) / (revealAtHandoff * (1 - incomingProgress))
    : 1;
  const incomingCropEase = (time: number) => {
    const progress = slideEase(time);
    return progress / (progress + cropBias * (1 - progress));
  };

  gsap.set(incoming, {
    width: to.width,
    height: to.height,
    autoRound: false,
    x: incomingStartX,
    ...sizePose(to, enteringPeek),
    ...cropPose(to, enteringPeek, direction),
    opacity: 1,
    filter: 'none',
  });
  gsap.set(outgoing, {
    width: from.width,
    height: from.height,
    autoRound: false,
    x: from.x,
    ...sizePose(from, from),
    ...cropPose(from, from),
    opacity: 1,
    filter: NEUTRAL_PEEK_FILTER,
  });
  if (replacementPeek) {
    gsap.set(replacementPeek, {
      x: landingPeek.x,
      y: landingPeek.y,
      width: landingPeek.width,
      height: landingPeek.height,
      autoRound: false,
      borderRadius: peekCorners(exitSide),
      opacity: 0,
    });
  }

  const timeline = gsap.timeline({
    id: 'gallery-preview-swap', paused: true, defaults: { duration: PREVIEW_SWAP_DURATION }, onComplete,
  })
    .addLabel('handoff', handoffTime)
    .to(incoming, { ...sizePose(to, to), ease: 'none' }, 0)
    .to(outgoing, { ...sizePose(from, landingPeek), ease: 'none' }, 0)
    .to(incoming, { x: to.x, ease: slideEase }, 0)
    .to(outgoing, { x: outgoingEndX, ease: slideEase }, 0)
    .to(incoming, { ...cropPose(to, to), ease: incomingCropEase }, 0)
    .to(outgoing, { ...cropPose(from, landingPeek, exitSide), duration: remainingTime, ease: 'power1.inOut' }, 'handoff')
    .to(outgoing, {
      opacity: isJump ? 0 : PREVIEW_PEEK_OPACITY,
      filter: PREVIEW_PEEK_FILTER,
      ease: 'none',
    }, 0);

  if (oldPeek && oldPeek !== replacementPeek) {
    timeline.to(oldPeek, { opacity: 0, duration: handoffTime, ease: 'power1.out' }, 0);
  }
  if (replacementPeek) {
    const revealDuration = PREVIEW_SWAP_DURATION / 4;
    timeline.to(replacementPeek, {
      opacity: PREVIEW_PEEK_OPACITY,
      duration: revealDuration,
      ease: 'power1.out',
    }, PREVIEW_SWAP_DURATION - revealDuration);
  }
  if (followingPeek) {
    const slot = peekFrame(to, direction);
    const clip = (amount: number) => direction === 1
      ? `inset(0% ${amount}% 0% 0%)`
      : `inset(0% 0% 0% ${amount}%)`;
    gsap.set(followingPeek, {
      x: slot.x + direction * slot.width,
      y: slot.y,
      width: slot.width,
      height: slot.height,
      autoRound: false,
      borderRadius: peekCorners(direction),
      clipPath: clip(100),
    });
    timeline.to(followingPeek, {
      x: slot.x,
      clipPath: clip(0),
      ease: (time: number) => {
        const progress = slideEase(time);
        const center = centerX(enteringPeek) + (to.x - incomingStartX) * progress;
        const height = enteringPeek.height + (to.height - enteringPeek.height) * time;
        const halfWidth = to.width * height / to.height * (0.5 - startInset / 100 * (1 - incomingCropEase(time)));
        const trailingEdgeOffset = direction * (center - centerX(to)) + halfWidth - to.width / 2;
        // Keep the peek outside the incoming photo and clip it to the outer edge of its slot.
        return 1 - Math.min(1, Math.max(1 - progress, trailingEdgeOffset / slot.width));
      },
    }, 0);
  }
  function timeForDistance(distance: number): number {
    const travel = Math.abs(outgoingEndX - from.x);
    if (!travel) return 0;
    const progress = Math.min(1, distance / travel);
    // Invert power1.inOut so a drag targets the photo's position, not a fraction of the duration.
    const time = progress <= 0.5 ? Math.sqrt(progress / 2) : 1 - Math.sqrt((1 - progress) / 2);
    return time * PREVIEW_SWAP_DURATION;
  }

  return { timeline, timeForDistance };
}
