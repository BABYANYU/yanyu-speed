// Modified by 烟雨: minimal layout without an operator footer.
import { Speedtest } from './components/speedtest';
import { loadTargets } from '@/lib/targets';

export default function Home() {
  const targets = loadTargets();

  return (
    <main className="speed">
      <Speedtest targets={targets} />
    </main>
  );
}
