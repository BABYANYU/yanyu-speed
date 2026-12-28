'use client';

import { Button } from '@base-ui/react/button';
import { useCapturing, useChoice, useMode, usePhase, useRunning } from '@/context/speedtest';
import { startDisabled } from '@/lib/speedtest-ui';
import { useGeo } from '@/hooks/use-geo';
import { useSpeedtestControls } from '@/hooks/use-speedtest';
import { useTargetIndex } from '@/hooks/use-target';
import type { Target } from '@/lib/targets';

interface StartButtonProps {
  targets: readonly Target[],
  idleSlot: React.ReactNode,
  runningSlot: React.ReactNode,
  doneSlot: React.ReactNode
}

export function StartButton({ targets, idleSlot, runningSlot, doneSlot }: StartButtonProps) {
  const phase = usePhase();
  const running = useRunning();
  // The region is not settled until the lookup has answered.
  const { isLoading: locating } = useGeo();
  const index = useTargetIndex(targets);
  const capturing = useCapturing();
  const choice = useChoice();
  const disabled = startDisabled(phase, capturing, locating, targets.length, choice);
  const { start, stop } = useSpeedtestControls(useMode(), targets[index], index);
  return (
    <Button
      disabled={disabled}
      onClick={() => { if (!disabled) (running ? stop : start)(); }}
      className="run"
    >
      {phase === 'idle' && idleSlot}
      {running && runningSlot}
      {phase === 'done' && doneSlot}
      {phase === 'error' && '测速失败 · 重试'}
    </Button>
  );
}
