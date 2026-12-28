'use client';

import { useCapturing, useSetRoot } from '@/context/speedtest';

/** The captured block; the element is published so the screenshot button can reach it. */
export function SpeedtestRoot({ children }: React.PropsWithChildren) {
  return <div inert={useCapturing()} ref={useSetRoot()} className="speed-shell">{children}</div>;
}
