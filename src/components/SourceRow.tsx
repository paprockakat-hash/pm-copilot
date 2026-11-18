import type { Source } from '../data/types';
import { Button } from './Button';
import './SourceRow.css';

export function SourceRow({ source, onToggle }: { source: Source; onToggle: () => void }) {
  return (
    <li className="source-row">
      <div className="source-row__avatar" aria-hidden="true">{source.name.charAt(0).toUpperCase()}</div>
      <div className="source-row__body">
        <h3 className="h3">{source.name}</h3>
        <p className="caption source-row__desc">{source.description}</p>
        <p className="caption source-row__status">{source.connected ? source.syncedLabel : 'Not connected'}</p>
      </div>
      {source.connected
        ? <Button variant="ghost" size="sm" onClick={onToggle} aria-label={`Disconnect ${source.name}`}>Disconnect</Button>
        : <Button variant="secondary" size="sm" className="source-row__connect" onClick={onToggle} aria-label={`Connect ${source.name}`}>Connect</Button>}
    </li>
  );
}
