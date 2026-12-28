'use client';

import { use } from 'react';
import { prettyBandwidth } from 'xbits';
import { DownloadContext, UploadContext, LatencyContext, usePhase } from '@/context/speedtest';
import { splitUnit } from '@/lib/split-unit';
import { TrendChart } from './trend-chart';
import { TREND_SAMPLES } from '@/hooks/use-speedtest';

function bandwidth(speed: number | null) {
  return speed == null
    ? { value: '—', unit: 'Mbps' }
    : splitUnit(prettyBandwidth(speed * 1e6, { locale: 'en-US', minimumFractionDigits: 1, maximumFractionDigits: 2 }));
}

const ticks: number[] = [];
for (let i = 0; i <= 72; i++) ticks.push(i);
const labels = { idle: '', latency: '正在测量延迟', download: '正在下载', upload: '正在上传', done: '', error: '测速失败' };

export function Gauge() {
  const phase = usePhase();
  const latency = use(LatencyContext);
  const speed = use(phase === 'upload' ? UploadContext : DownloadContext).speed;
  const figure = phase === 'latency'
    ? { value: latency == null ? '—' : Math.round(latency), unit: 'ms' }
    : bandwidth(speed);
  // Log scale keeps the dial responsive from low-bandwidth links to 10 Gbps.
  const active = Math.min(72, Math.round(18 * Math.log10(1 + (speed ?? 0))));
  const marker = active > 0 ? active : -1;
  return (
    <div className="gauge">
      <svg viewBox="0 0 368 188" aria-hidden>
        {ticks.map(i => (
          <line
            key={i}
            transform={`rotate(${i * 2.5 - 90} 184 184)`}
            x1="184"
            x2="184"
            y1="5"
            y2={i === marker ? 37 : (i % 6 === 0 ? 31 : 24)}
            stroke={i <= marker ? 'var(--jade)' : 'var(--rule)'}
            strokeWidth={i === marker ? 5 : 2.3}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="reading">
        <span role="status">{labels[phase]}</span>
        <b>{figure.value}</b>
        <span>{figure.unit}</span>
      </div>
    </div>
  );
}

export function SpeedReadout({ direction, chart = false }: { direction: 'download' | 'upload', chart?: boolean }) {
  const { speed, sustained, trend } = use(direction === 'download' ? DownloadContext : UploadContext);
  if (chart) {
    return (
      <div className="trend">
        <TrendChart samples={trend} capacity={Math.max(trend.length, TREND_SAMPLES)} marker={sustained} markerLabel="持续速度" tone={direction} />
      </div>
    );
  }
  const figure = bandwidth(speed);
  return <dd>{figure.value}<span>{figure.unit}</span></dd>;
}
