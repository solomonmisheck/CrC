import { useState } from 'react';

// Helpers for dotted keys like "counts.adults"
const getVal = (obj, path) =>
  path.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);

const setVal = (obj, path, value) => {
  const keys = path.split('.');
  const clone = structuredClone(obj);
  let cur = clone;
  keys.slice(0, -1).forEach((k) => {
    cur[k] = cur[k] ?? {};
    cur = cur[k];
  });
  cur[keys[keys.length - 1]] = value;
  return clone;
};

// Format an ISO date for the value of <input type=date|datetime-local>.
const toInputDate = (value, type) => {
  if (!value) return '';
  const d = new Date(value);
  if (isNaN(d)) return '';
  return type === 'datetime'
    ? d.toISOString().slice(0, 16)
    : d.toISOString().slice(0, 10);
};

/**
 * Renders a form from a module's field config.
 * Calls onSubmit(payload) with the collected values.
 */
export default function ResourceForm({ fields, initial = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  const update = (key, value) => setForm((f) => setVal(f, key, value));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {fields.map((field) => {
        const value = getVal(form, field.key);
        return (
          <div className="field" key={field.key}>
            {field.type !== 'checkbox' && (
              <label>
                {field.label}
                {field.required && ' *'}
              </label>
            )}

            {field.type === 'textarea' && (
              <textarea
                rows={3}
                value={value || ''}
                required={field.required}
                onChange={(e) => update(field.key, e.target.value)}
              />
            )}

            {field.type === 'select' && (
              <select
                value={value || ''}
                required={field.required}
                onChange={(e) => update(field.key, e.target.value)}
              >
                <option value="">— select —</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}

            {field.type === 'checkbox' && (
              <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="checkbox"
                  style={{ width: 'auto' }}
                  checked={!!value}
                  onChange={(e) => update(field.key, e.target.checked)}
                />
                {field.label}
              </label>
            )}

            {(field.type === 'date' || field.type === 'datetime') && (
              <input
                type={field.type === 'datetime' ? 'datetime-local' : 'date'}
                value={toInputDate(value, field.type)}
                required={field.required}
                onChange={(e) => update(field.key, e.target.value)}
              />
            )}

            {['text', 'email', 'number'].includes(field.type) && (
              <input
                type={field.type}
                value={value ?? ''}
                required={field.required}
                onChange={(e) =>
                  update(
                    field.key,
                    field.type === 'number'
                      ? e.target.value === '' ? '' : Number(e.target.value)
                      : e.target.value
                  )
                }
              />
            )}
          </div>
        );
      })}

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  );
}
