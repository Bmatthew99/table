import React, { useState } from 'react';
import { COLORS, SIZES, STATUSES, SOURCES } from '../data/dictionaries';
import { IconClose, IconPlus, IconTrash } from './icons';

const empty = {
  source: '',
  dateStart: '',
  dateEnd: '',
  customerName: '',
  productName: '',
  personalization: [],
  color: '',
  size: '',
  design: '',
  additionalProducts: [],
  recipient: { name: '', address: '' },
  pdfUrl: '',
  status: 'Новий',
  tracking: '',
  mockupUrl: '',
};

export function OrderForm({ order, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(() => order ? deepClone(order) : deepClone(empty));

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }));
  }
  function setRecipient(field, value) {
    setForm(f => ({ ...f, recipient: { ...f.recipient, [field]: value } }));
  }

  function addPers() {
    set('personalization', [...form.personalization, { label: '', value: '' }]);
  }
  function updatePers(i, key, value) {
    const next = form.personalization.slice();
    next[i] = { ...next[i], [key]: value };
    set('personalization', next);
  }
  function removePers(i) {
    set('personalization', form.personalization.filter((_, idx) => idx !== i));
  }

  function addAdd() {
    set('additionalProducts', [...form.additionalProducts, { type: '', value: '+' }]);
  }
  function updateAdd(i, key, value) {
    const next = form.additionalProducts.slice();
    next[i] = { ...next[i], [key]: value };
    set('additionalProducts', next);
  }
  function removeAdd(i) {
    set('additionalProducts', form.additionalProducts.filter((_, idx) => idx !== i));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <form className="drawer" onClick={e => e.stopPropagation()} onSubmit={handleSubmit}>
        <div className="drawer-header">
          <h2>{order ? `Замовлення #${order.id}` : 'Нове замовлення'}</h2>
          <button type="button" className="icon-btn" onClick={onClose}><IconClose /></button>
        </div>

        <div className="drawer-body">
          <div className="grid-2">
            <Field label="Джерело">
              <select value={form.source} onChange={e => set('source', e.target.value)}>
                <option value="">—</option>
                {Object.keys(SOURCES).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>

            <Field label="Статус">
              <select value={form.status} onChange={e => set('status', e.target.value)}>
                {Object.keys(STATUSES).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>

            <Field label="Дата початку">
              <input type="date" value={form.dateStart} onChange={e => set('dateStart', e.target.value)} />
            </Field>

            <Field label="Дата дедлайну">
              <input type="date" value={form.dateEnd} onChange={e => set('dateEnd', e.target.value)} />
            </Field>

            <Field label="Ім'я замовника">
              <input value={form.customerName} onChange={e => set('customerName', e.target.value)} />
            </Field>

            <Field label="Назва товару">
              <input value={form.productName} onChange={e => set('productName', e.target.value)} />
            </Field>

            <Field label="Колір">
              <select value={form.color} onChange={e => set('color', e.target.value)}>
                <option value="">—</option>
                {Object.keys(COLORS).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            <Field label="Розмір">
              <select value={form.size} onChange={e => set('size', e.target.value)}>
                <option value="">—</option>
                {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>

            <Field label="Дизайн">
              <input value={form.design} onChange={e => set('design', e.target.value)} />
            </Field>

            <Field label="Трекінг">
              <input value={form.tracking} onChange={e => set('tracking', e.target.value)} />
            </Field>
          </div>

          <Section
            title="Персоналізація"
            onAdd={addPers}
            empty="Додай поля персоналізації"
            items={form.personalization}
            renderItem={(p, i) => (
              <div className="row-fields" key={i}>
                <input
                  placeholder="Підпис (напр. Табличка)"
                  value={p.label}
                  onChange={e => updatePers(i, 'label', e.target.value)}
                />
                <input
                  placeholder="Значення"
                  value={p.value}
                  onChange={e => updatePers(i, 'value', e.target.value)}
                />
                <button type="button" className="icon-btn" onClick={() => removePers(i)}>
                  <IconTrash />
                </button>
              </div>
            )}
          />

          <Section
            title="Додатковий товар"
            onAdd={addAdd}
            empty="Без додаткових товарів"
            items={form.additionalProducts}
            renderItem={(a, i) => (
              <div className="row-fields" key={i}>
                <input
                  placeholder="Тип (Пол./Акрил…)"
                  value={a.type}
                  onChange={e => updateAdd(i, 'type', e.target.value)}
                />
                <input
                  placeholder="Значення"
                  value={a.value}
                  onChange={e => updateAdd(i, 'value', e.target.value)}
                />
                <button type="button" className="icon-btn" onClick={() => removeAdd(i)}>
                  <IconTrash />
                </button>
              </div>
            )}
          />

          <h3 className="section-title">Отримувач</h3>
          <div className="grid-2">
            <Field label="Ім'я отримувача">
              <input value={form.recipient.name} onChange={e => setRecipient('name', e.target.value)} />
            </Field>
            <Field label="Адреса / контакт">
              <input value={form.recipient.address} onChange={e => setRecipient('address', e.target.value)} />
            </Field>
          </div>

          <div className="grid-2">
            <Field label="PDF URL">
              <input value={form.pdfUrl} onChange={e => set('pdfUrl', e.target.value)} />
            </Field>
            <Field label="URL макету">
              <input value={form.mockupUrl} onChange={e => set('mockupUrl', e.target.value)} />
            </Field>
          </div>
        </div>

        <div className="drawer-footer">
          {onDelete && (
            <button type="button" className="btn-danger" onClick={() => {
              if (window.confirm('Видалити замовлення?')) onDelete();
            }}>
              <IconTrash /> Видалити
            </button>
          )}
          <div className="footer-spacer" />
          <button type="button" className="btn-ghost" onClick={onClose}>Скасувати</button>
          <button type="submit" className="btn-primary">Зберегти</button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function Section({ title, items, onAdd, renderItem, empty }) {
  return (
    <div className="form-section">
      <div className="section-head">
        <h3 className="section-title">{title}</h3>
        <button type="button" className="btn-ghost small" onClick={onAdd}>
          <IconPlus /> Додати
        </button>
      </div>
      {items.length === 0 && <div className="muted small">{empty}</div>}
      {items.map(renderItem)}
    </div>
  );
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
