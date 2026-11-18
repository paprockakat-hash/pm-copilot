import { Fragment } from 'react';
import type { WorkflowStep } from '../data/types';
import './WorkflowSteps.css';

const STATE_LABEL = { complete: 'done', current: 'current step', upcoming: 'not started' } as const;

/** The discovery cycle as a row of steps, ending in a loop-back arrow. */
export function WorkflowSteps({ steps, caption }: { steps: WorkflowStep[]; caption?: string }) {
  return (
    <>
      <ol className="workflow" aria-label="Workflow progress">
        {steps.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && <li className="workflow__connector" aria-hidden="true">→</li>}
            <li className={`workflow__step workflow__step--${s.state}`} aria-current={s.state === 'current' ? 'step' : undefined}>
              {s.state === 'complete' && <span className="workflow__check" aria-hidden="true">✓</span>}
              {s.label}
              <span className="visually-hidden"> ({STATE_LABEL[s.state]})</span>
            </li>
          </Fragment>
        ))}
        <li className="workflow__connector workflow__connector--loop" aria-hidden="true" title="Feeds back into the next cycle">↻</li>
      </ol>
      {caption && <p className="caption workflow__caption">{caption}</p>}
    </>
  );
}
