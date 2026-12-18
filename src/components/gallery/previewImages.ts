type Load = { promise: Promise<HTMLImageElement | null>; image?: HTMLImageElement; settled: boolean };

export function createPreviewImages(onReady: () => void) {
  const loads = new Map<string, Load>();
  let wanted = new Set<string>();

  return {
    ready: (src: string) => loads.get(src)?.image,
    load(src: string, priority: 'high' | 'auto' | 'low' = 'auto', retry = false) {
      const existing = loads.get(src);
      if (existing && !(retry && existing.settled && !existing.image)) return existing.promise;

      const image = new Image();
      image.fetchPriority = priority;
      image.src = src;
      const request: Load = {
        settled: false,
        promise: image.decode().then(() => image, () => null).then((decoded) => {
          request.settled = true;
          if (loads.get(src) === request) {
            if (wanted.has(src)) request.image = decoded ?? undefined;
            else loads.delete(src);
            if (decoded) onReady();
          }
          return decoded;
        }),
      };
      loads.set(src, request);
      return request.promise;
    },
    retain(sources: string[]) {
      wanted = new Set(sources);
      for (const [src, request] of loads) {
        if (wanted.has(src)) continue;
        if (request.settled) loads.delete(src);
        else request.image = undefined;
      }
    },
    clear() {
      wanted.clear();
      loads.clear();
    },
  };
}
