import { useId } from 'react';

// A row of choices where one is picked. Real radio buttons, so arrow keys work.
export default function Segmented({ label, options, value, onChange, className = '' }) {
  const name = useId();
  return (
    <fieldset className={`seg ${className}`}>
      <legend className="hidden">{label}</legend>
      {options.map((o) => (
        <label key={o.id}>
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span>{o.art}{o.name}</span>
        </label>
      ))}
    </fieldset>
  );
}
