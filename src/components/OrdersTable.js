import React, { useEffect, useMemo, useState } from 'react';
import { OrderRow } from './OrderRow';
import { OrderForm } from './OrderForm';
import { ordersService } from '../data/ordersService';
import { IconPlus, IconFilter, IconPrint, IconClock, IconSearch } from './icons';

const COLUMNS = [
  '#', 'Джерело', 'Дата', "Ім'я замовника", 'Назва товару', 'Персоналізація',
  'Колір', 'Розмір', 'Дизайн', 'Дод.товар', "Ім'я отримувача",
  '', 'Статус', 'Трекінг', 'Макет', '',
];

export function OrdersTable() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // null | 'new' | order obj
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    const data = await ordersService.list();
    setOrders(data);
    setLoading(false);
  }

  useEffect(() => { refresh(); }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return orders;
    const q = search.toLowerCase();
    return orders.filter(o =>
      [o.id, o.customerName, o.productName, o.tracking, o.recipient?.name, o.source]
        .filter(Boolean).some(v => String(v).toLowerCase().includes(q))
    );
  }, [orders, search]);

  async function handleSave(order) {
    if (editing === 'new') {
      await ordersService.create(order);
    } else {
      await ordersService.update(editing.id, order);
    }
    setEditing(null);
    refresh();
  }

  async function handleDelete(id) {
    await ordersService.remove(id);
    setEditing(null);
    refresh();
  }

  return (
    <div className="orders-page">
      <div className="toolbar">
        <div className="toolbar-left">
          <button className="btn-primary" onClick={() => setEditing('new')}>
            <IconPlus /> Новий рядок
          </button>
          <button className="icon-btn" title="Фільтр"><IconFilter /></button>
          <button className="icon-btn" title="Друк"><IconPrint /></button>
        </div>
        <div className="toolbar-right">
          <button className="icon-btn" title="Історія"><IconClock /></button>
          <div className="search">
            <IconSearch />
            <input
              placeholder="Пошук..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              {COLUMNS.map((c, i) => <th key={i}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={COLUMNS.length} className="empty">Завантаження…</td></tr>
            )}
            {!loading && filtered.length === 0 && (
              <tr><td colSpan={COLUMNS.length} className="empty">Замовлень не знайдено</td></tr>
            )}
            {!loading && filtered.map(o => (
              <OrderRow key={o.id} order={o} onEdit={setEditing} />
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <OrderForm
          order={editing === 'new' ? null : editing}
          onSave={handleSave}
          onDelete={editing === 'new' ? null : () => handleDelete(editing.id)}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
