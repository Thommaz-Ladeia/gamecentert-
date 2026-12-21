'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Check, Plus, X } from 'lucide-react';

const BUTTON_VARIANTS = {
  primary: 'bg-accent text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.4)]',
  secondary: 'bg-raised text-text',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof BUTTON_VARIANTS;
}

export function Button({ variant = 'secondary', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl px-4 py-2 text-base font-semibold leading-tight transition-transform active:scale-[0.98] disabled:opacity-40 ${BUTTON_VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}

/** Ações principais, sempre ao alcance do polegar. */
export function ActionBar({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="h-24" />
      <div className="fixed inset-x-0 bottom-0 z-30 bg-linear-to-t from-ground from-70% to-transparent pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-6">
        <div className="mx-auto flex max-w-lg gap-3 px-4 *:flex-1">{children}</div>
      </div>
    </>
  );
}

export function Field({
  label,
  action,
  children,
}: {
  label: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section role="group" aria-label={label}>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{label}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function TextButton({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-medium text-accent disabled:opacity-40"
      {...props}
    >
      {children}
    </button>
  );
}

interface OptionPickerProps {
  label: string;
  options: Array<{ value: number; label: string; disabled?: boolean }>;
  value: number;
  onChange: (value: number) => void;
}

export function OptionPicker({ label, options, value, onChange }: OptionPickerProps) {
  return (
    <Field label={label}>
      <div className="flex gap-1 rounded-2xl bg-surface p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            disabled={option.disabled}
            onClick={() => onChange(option.value)}
            className={`min-h-11 flex-1 rounded-xl px-1 text-sm transition-colors disabled:opacity-30 ${
              option.value === value ? 'bg-accent font-semibold text-ink' : 'text-muted'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Field>
  );
}

interface TogglePickerProps<Id extends string> {
  label: string;
  items: Array<{ id: Id; label: string; count: number }>;
  selected: Id[];
  onToggle: (id: Id) => void;
  emptyMessage: string;
}

export function TogglePicker<Id extends string>({
  label,
  items,
  selected,
  onToggle,
  emptyMessage,
}: TogglePickerProps<Id>) {
  return (
    <Field label={label}>
      <ul className="divide-y divide-ground overflow-hidden rounded-xl bg-surface">
        {items.map((item) => {
          const active = selected.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onToggle(item.id)}
                className="flex min-h-12 w-full items-center gap-3 px-4 text-left text-base -outline-offset-2"
              >
                <CheckMark active={active} />
                <span className={`flex-1 ${active ? '' : 'text-muted'}`}>{item.label}</span>
                <span className="text-sm tabular-nums text-muted">{item.count}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {selected.length === 0 && (
        <p role="alert" className="mt-2 text-sm text-accent">
          {emptyMessage}
        </p>
      )}
    </Field>
  );
}

export function CheckMark({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-6 shrink-0 items-center justify-center rounded-md ${
        active ? 'bg-accent text-ink' : 'bg-raised'
      }`}
    >
      {active && <Check className="size-4" strokeWidth={3} />}
    </span>
  );
}

interface NameListProps {
  label: string;
  itemLabel: string;
  items: Array<{ key: string; name: string; color?: string }>;
  min: number;
  max: number;
  onRename: (index: number, name: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}

export function NameList({
  label,
  itemLabel,
  items,
  min,
  max,
  onRename,
  onAdd,
  onRemove,
}: NameListProps) {
  return (
    <Field
      label={`${label} (${items.length})`}
      action={
        <TextButton onClick={onAdd} disabled={items.length >= max}>
          <Plus className="size-4" />
          Adicionar
        </TextButton>
      }
    >
      <ul className="grid grid-cols-2 gap-2">
        {items.map((item, index) => (
          <li key={item.key} className="flex min-w-0 items-center rounded-xl bg-surface pl-3.5">
            {item.color && (
              <span
                aria-hidden
                className="mr-2 size-3 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
            )}
            <input
              type="text"
              value={item.name}
              maxLength={28}
              autoComplete="off"
              enterKeyHint="done"
              placeholder="Nome"
              aria-label={`Nome: ${itemLabel} ${index + 1}`}
              onFocus={(event) => event.target.select()}
              onChange={(event) => onRename(index, event.target.value)}
              className="min-h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted"
            />
            {items.length > min && (
              <button
                type="button"
                onClick={() => onRemove(index)}
                aria-label={`Remover ${item.name}`}
                className="flex h-12 w-10 shrink-0 items-center justify-center text-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </Field>
  );
}
