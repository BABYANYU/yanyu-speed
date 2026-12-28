'use client';

import * as stylex from '@stylexjs/stylex';
import { Menu } from '@base-ui/react/menu';
import { menuStyles } from '../../styles/menu.stylex';
import { useCapturing, useResetResult, useRunning, useSetChoice } from '@/context/speedtest';
import { useTargetIndex } from '@/hooks/use-target';
import type { Target } from '@/lib/targets';
import { colors } from '../../styles/tokens.stylex';

const styles = stylex.create({
  note: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: 400,
    color: colors.inkFaint
  }
});

interface RegionMenuClientProps {
  targets: readonly Target[],
  triggerIconSlot: React.ReactNode,
  checkSlot: React.ReactNode
}

export function RegionMenuClient({ targets, triggerIconSlot, checkSlot }: RegionMenuClientProps) {
  const index = useTargetIndex(targets);
  const value = targets[index];
  const setChoice = useSetChoice();
  const running = useRunning();
  const capturing = useCapturing();
  const disabled = running || capturing;
  const reset = useResetResult();
  const changeRegion = (next: unknown) => {
    if (disabled || typeof next !== 'number' || !Number.isSafeInteger(next) || next < 0 || next >= targets.length) return;
    if (next !== index) reset();
    setChoice(next);
  };

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        disabled={disabled}
        aria-label={`测速节点：${value.name}`}
        title="测速节点"
        {...stylex.props(menuStyles.trigger, menuStyles.labelled)}
      >
        <span>{value.name}</span>
        {triggerIconSlot}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="center" sideOffset={8} {...stylex.props(menuStyles.positioner)}>
          <Menu.Popup {...stylex.props(menuStyles.popup)}>
            <Menu.RadioGroup value={index} onValueChange={changeRegion}>
              {targets.map((target, i) => (
                <Menu.RadioItem key={target.name} value={i} closeOnClick {...stylex.props(menuStyles.item)}>
                  <span>
                    {target.name}
                    {target.upload.length === 0 && <span {...stylex.props(styles.note)}>不支持上传</span>}
                  </span>
                  <Menu.RadioItemIndicator {...stylex.props(menuStyles.check)}>
                    {checkSlot}
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
