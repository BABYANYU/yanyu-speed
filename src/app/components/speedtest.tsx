// Modified by 烟雨: local wordmark and removal of optional upstream promotion.
import { ComposeContextProvider } from 'foxact/compose-context-provider';
import { CameraIcon, EyeIcon, EyeOffIcon, ArrowDownIcon, ArrowUpIcon, ChevronDownIcon } from 'lucide-react';
import { Connections } from './connections';
import { DirectionSection } from './direction-section';
import { GeoValue } from './geo-value';
import { PrivacyToggle } from './privacy-toggle';
import { RegionMenu } from './region-menu';
import { ScreenshotButton } from './screenshot-button';
import { Gauge, SpeedReadout } from './speed-readout';
import { CapturingProvider, ChoiceProvider, DownloadProvider, JitterProvider, LatencyProvider, ModeProvider, PhaseProvider, RedactedProvider, RootProvider, RunSessionProvider, RunTargetProvider, UploadProvider } from '@/context/speedtest';
import { SpeedtestRoot } from './speedtest-root';
import { StartButton } from './start-button';
import { StatValue } from './stat-value';
import type { StatKey } from './stat-value';
import { ThemeMenu } from '@/components/theme-menu';
import type { Target } from '@/lib/targets';

/** Stands in for a masked value so a screenshot reads as deliberate redaction. */
const hiddenJsx = (
  <span className="hidden-value">
    <EyeOffIcon size={12} strokeWidth={1.8} aria-hidden />
    已隐藏
  </span>
);

/** One `createContextState` per concern, so a leaf re-renders only for the state it reads. */
const contexts = [
  <RunSessionProvider key="session" />,
  <RunTargetProvider key="runTarget" />,
  <PhaseProvider key="phase" />,
  <LatencyProvider key="latency" />,
  <JitterProvider key="jitter" />,
  <DownloadProvider key="download" />,
  <UploadProvider key="upload" />,
  <ModeProvider key="mode" />,
  <ChoiceProvider key="choice" />,
  <RedactedProvider key="redacted" />,
  <CapturingProvider key="capturing" />,
  <RootProvider key="root" />
];

interface SpeedtestProps {
  /** Regions to test against, in menu order; parsed from the environment on the server. */
  targets: readonly Target[]
}

/** The static layout; every live value is a small client leaf reading the provider. */
export function Speedtest({ targets }: SpeedtestProps) {
  return (
    <ComposeContextProvider contexts={contexts}>
      <SpeedtestRoot>
        <header className="mast">
          <h1><strong>YANYU</strong> SPEED</h1>
          <div data-screenshot="hide" className="actions">
            <ScreenshotButton>
              <CameraIcon size={21} strokeWidth={1.7} aria-hidden />
              <span>截图</span>
            </ScreenshotButton>
            <ThemeMenu />
          </div>
        </header>
        <div className="instrument">
          <RegionMenu targets={targets} />
          <Gauge />
          <div className="controls" data-screenshot="hide">
            <StartButton targets={targets} idleSlot="开始测速" runningSlot="停止测速" doneSlot="重新测速" />
            <Connections />
          </div>
        </div>
        <dl className="metrics">
          <div>
            <dt><ArrowDownIcon size={18} aria-hidden />下载</dt>
            <SpeedReadout direction="download" />
          </div>
          <div>
            <dt><ArrowUpIcon size={18} aria-hidden />上传</dt>
            <SpeedReadout direction="upload" />
          </div>
          <Stat label="延迟" stat="latency" />
          <Stat label="抖动" stat="jitter" />
        </dl>
        <details className="network">
          <summary>网络详情<ChevronDownIcon size={19} aria-hidden /></summary>
          <div className="trends">
            <DirectionSection direction="download" targets={targets}>
              <h2>下载趋势</h2>
              <SpeedReadout direction="download" chart />
              <dl>
                <Stat label="下载延迟" stat="downloadLatency" />
                <Stat label="已下载" stat="downloaded" />
              </dl>
            </DirectionSection>
            <DirectionSection direction="upload" targets={targets}>
              <h2>上传趋势</h2>
              <SpeedReadout direction="upload" chart />
              <dl>
                <Stat label="上传延迟" stat="uploadLatency" />
                <Stat label="已上传" stat="uploaded" />
              </dl>
            </DirectionSection>
          </div>
          <dl className="geo">
            <div><dt>IP 地址</dt><GeoValue field="ip" hiddenSlot={hiddenJsx} /></div>
            <div><dt>位置</dt><GeoValue field="location" /></div>
            <div><dt>运营商</dt><GeoValue field="isp" hiddenSlot={hiddenJsx} /></div>
          </dl>
          <p data-screenshot="hide" className="privacy">
            <span>截图默认隐藏 IP 与运营商信息</span>
            <PrivacyToggle
              showSlot={<><EyeIcon size={14} strokeWidth={1.8} aria-hidden />显示详情</>}
              hideSlot={<><EyeOffIcon size={14} strokeWidth={1.8} aria-hidden />隐藏详情</>}
            />
          </p>
        </details>
      </SpeedtestRoot>
    </ComposeContextProvider>
  );
}

function Stat({ label, stat }: { label: string, stat: StatKey }) {
  return (
    <div>
      <dt>{label}</dt>
      <StatValue stat={stat} compact />
    </div>
  );
}
