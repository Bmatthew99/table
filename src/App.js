import React, { useState } from 'react';
import { OrdersTable } from './components/OrdersTable';
import { IconGrid } from './components/icons';

const TABS = [
  { key: 'orders',     label: 'Замовлення' },
  { key: 'materials',  label: 'Матеріали' },
  { key: 'goods',      label: 'Товари' },
  { key: 'finance',    label: 'Фінанси' },
  { key: 'stats',      label: 'Статистика' },
];

export default function App() {
  const [tab, setTab] = useState('orders');

  return (
    <div className="app">
      <header className="app-header">
        <button className="icon-btn header-grid" title="Меню"><IconGrid /></button>
        <nav className="tabs">
          {TABS.map(t => (
            <button
              key={t.key}
              className={`tab ${tab === t.key ? 'active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="user">
          <span className="user-name">матвій</span>
          <span className="avatar">M</span>
        </div>
      </header>

      <main className="app-main">
        {tab === 'orders' && <OrdersTable />}
        {tab !== 'orders' && (
          <div className="placeholder">
            <p>Розділ «{TABS.find(t => t.key === tab).label}» — у розробці.</p>
          </div>
        )}
      </main>
    </div>
  );
}
