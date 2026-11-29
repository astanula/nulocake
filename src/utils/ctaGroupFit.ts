const GROUP_SELECTOR = '.section-cta-group';
const BUTTON_SELECTOR = ':scope > .btn-cta';
const FIT_ATTR = 'data-cta-fit';
const SCALE_VAR = '--cta-fit-scale';
const MIN_SCALE_VAR = '--btn-cta-min-scale';
const FIT_EPSILON_PX = 1;

type CtaGroup = { el: HTMLElement; buttons: HTMLElement[]; width: number };

const px = (value: string) => parseFloat(value) || 0;

function setScale(buttons: HTMLElement[], scale: string | null) {
  for (const button of buttons) {
    if (scale === null) button.style.removeProperty(SCALE_VAR);
    else button.style.setProperty(SCALE_VAR, scale);
  }
}

function fitGroup({ el, buttons }: CtaGroup) {
  const groupStyle = getComputedStyle(el);
  const available = px(groupStyle.width) - FIT_EPSILON_PX;
  if (available <= 0) return;

  el.setAttribute(FIT_ATTR, 'row');
  setScale(buttons, null);
  let scalable = 0;
  let fixed = px(groupStyle.columnGap) * (buttons.length - 1);
  for (const button of buttons) {
    const style = getComputedStyle(button);
    const border = px(style.borderLeftWidth) + px(style.borderRightWidth);
    scalable += px(style.width) - border;
    fixed += border;
  }

  const scale = (available - fixed) / scalable;
  if (scale >= 1) return;
  const minScale = Math.min(1, px(groupStyle.getPropertyValue(MIN_SCALE_VAR)) || 1);
  if (scale < minScale) el.setAttribute(FIT_ATTR, 'wrap');
  setScale(buttons, String(Math.max(minScale, Math.floor(scale * 1000) / 1000)));
}

export function mountCtaGroupFit(root: ParentNode = document): () => void {
  const groups = Array.from(root.querySelectorAll<HTMLElement>(GROUP_SELECTOR), (el): CtaGroup => ({
    el,
    buttons: Array.from(el.querySelectorAll<HTMLElement>(BUTTON_SELECTOR)),
    width: -1,
  })).filter((group) => group.buttons.length > 1);
  if (groups.length === 0) return () => {};

  const pending = new Set<CtaGroup>();
  let frame = 0;
  const schedule = (group: CtaGroup) => {
    pending.add(group);
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      pending.forEach(fitGroup);
      pending.clear();
    });
  };
  const scheduleAll = () => groups.forEach(schedule);

  const observer = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const group = groups.find(({ el }) => el === target);
      if (!group || contentRect.width === group.width) continue;
      group.width = contentRect.width;
      schedule(group);
    }
  });
  groups.forEach(({ el }) => observer.observe(el));
  document.fonts.addEventListener('loadingdone', scheduleAll);
  scheduleAll();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.fonts.removeEventListener('loadingdone', scheduleAll);
    for (const { el, buttons } of groups) {
      el.removeAttribute(FIT_ATTR);
      setScale(buttons, null);
    }
  };
}
