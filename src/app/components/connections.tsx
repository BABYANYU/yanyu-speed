'use client';

import { Button } from '@base-ui/react/button';
import { useCapturing, useMode, useResetResult, useRunning, useSetMode } from '@/context/speedtest';
import type { ThreadMode } from '@/lib/engine';

export function Connections() {
  const mode = useMode();
  const setMode = useSetMode();
  const running = useRunning();
  const capturing = useCapturing();
  const disabled = running || capturing;
  const reset = useResetResult();
  const changeMode = (next: ThreadMode) => {
    if (disabled || next === mode) return;
    reset();
    setMode(next);
  };
  return (
    <div className="modes" role="group" aria-label="连接模式">
      <Button disabled={disabled} aria-pressed={mode === 'multi'} onClick={() => changeMode('multi')}>多线程</Button>
      <Button disabled={disabled} aria-pressed={mode === 'single'} onClick={() => changeMode('single')}>单线程</Button>
    </div>
  );
}
