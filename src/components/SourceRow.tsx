import amplitude from '../assets/logos/amplitude.webp';
import gong from '../assets/logos/gong.png';
import jira from '../assets/logos/jira.webp';
import notion from '../assets/logos/notion.webp';
import type { Source } from '../data/types';
import { Button } from './Button';
import './SourceRow.css';

const LOGOS: Record<string, string> = { amplitude, gong, jira, notion };

export function SourceRow({ source, onToggle }: { source: Source; onToggle: () => void }) {
  return (
    <li className="source-row">
      {/* Decorative: the name is in the heading next to it. */}
      <img className="source-row__logo" src={LOGOS[source.id]} alt="" width={40} height={40} />
      <div className="source-row__body">
        <h3 className="h3">{source.name}</h3>
        <p className="caption source-row__desc">{source.description}</p>
      </div>
      {source.connected
        ? <Button variant="ghost" size="sm" onClick={onToggle} aria-label={`Disconnect ${source.name}`}>Disconnect</Button>
        : <Button variant="secondary" size="sm" className="source-row__connect" onClick={onToggle} aria-label={`Connect ${source.name}`}>Connect</Button>}
    </li>
  );
}
