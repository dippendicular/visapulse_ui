'use client';
import type { ReactNode } from 'react';
import { ABILITIES, EDUCATION, EDUCATION_LABELS, type Clb4, type Education } from '@/calc';

export const inputCls = 'mt-2 block min-h-12 w-full rounded-(--radius-input) border border-line bg-white px-4 text-ink';

export function Field({ label, help, children }: { label: string; help?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {children}
      {help ? <span className="mt-1 block text-xs font-normal text-muted">{help}</span> : null}
    </label>
  );
}

export function NumberSelect({ label, value, onChange, options, help }: { label: string; value: number; onChange: (v: number) => void; options: { value: number; label: string }[]; help?: string }) {
  return (
    <Field label={label} help={help}>
      <select className={inputCls} value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

export function EducationSelect({ label, value, onChange }: { label: string; value: Education; onChange: (v: Education) => void }) {
  return (
    <Field label={label}>
      <select className={inputCls} value={value} onChange={(e) => onChange(e.target.value as Education)}>
        {EDUCATION.map((e) => <option key={e} value={e}>{EDUCATION_LABELS[e]}</option>)}
      </select>
    </Field>
  );
}

export function Toggle({ label, checked, onChange, help }: { label: string; checked: boolean; onChange: (v: boolean) => void; help?: string }) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" className="mt-0.5 size-5 accent-accent" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span><span className="font-medium">{label}</span>{help ? <span className="block text-xs text-muted">{help}</span> : null}</span>
    </label>
  );
}

const clbOptions = [{ value: 0, label: 'CLB 3 or less' }, ...[4, 5, 6, 7, 8, 9, 10].map((n) => ({ value: n, label: n === 10 ? 'CLB 10+' : `CLB ${n}` }))];

/** Four CLB selects (reading, writing, listening, speaking). */
export function ClbFields({ legend, value, onChange }: { legend: string; value: Clb4; onChange: (v: Clb4) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ABILITIES.map((a) => (
          <label key={a} className="text-xs capitalize text-muted">{a}
            <select className={inputCls} value={value[a]} onChange={(e) => onChange({ ...value, [a]: Number(e.target.value) })}>
              {clbOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p className="mt-1 text-xs text-muted">Not sure of your CLB? Use the <a href="/tools/clb-converter" className="underline">language converter</a>.</p>
    </fieldset>
  );
}

export const years = (max: number, plusLabel = true) =>
  Array.from({ length: max + 1 }, (_, i) => ({ value: i, label: i === 0 ? 'None / less than 1 year' : i === max && plusLabel ? `${i}+ years` : `${i} year${i > 1 ? 's' : ''}` }));
