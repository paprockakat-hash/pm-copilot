import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import './Field.css';

type FieldProps =
  | ({ label: string; multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
  | ({ label: string; multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>);

export function Field(props: FieldProps) {
  const autoId = useId();
  const id = props.id ?? autoId;
  if (props.multiline) {
    const { label, multiline: _m, ...rest } = props;
    return (
      <div className="field">
        <label className="field__label" htmlFor={id}>{label}</label>
        <textarea id={id} className="field__control field__control--multiline" rows={4} {...rest} />
      </div>
    );
  }
  const { label, multiline: _m, type = 'text', ...rest } = props;
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <input id={id} type={type} className="field__control" autoComplete="off" {...rest} />
    </div>
  );
}
