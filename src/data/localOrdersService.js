import { seedOrders } from './seedData';

const STORAGE_KEY = 'orders-crm:orders';

function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedOrders));
    return [...seedOrders];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [...seedOrders];
  }
}

function save(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function nextId(orders) {
  const max = orders.reduce((m, o) => Math.max(m, parseInt(o.id, 10) || 0), 0);
  return String(max + 1);
}

export const localOrdersService = {
  async list() {
    return load().sort((a, b) => parseInt(b.id, 10) - parseInt(a.id, 10));
  },
  async create(order) {
    const orders = load();
    const newOrder = { ...order, id: order.id || nextId(orders) };
    orders.push(newOrder);
    save(orders);
    return newOrder;
  },
  async update(id, patch) {
    const orders = load();
    const idx = orders.findIndex(o => o.id === id);
    if (idx === -1) throw new Error('Order not found: ' + id);
    orders[idx] = { ...orders[idx], ...patch, id };
    save(orders);
    return orders[idx];
  },
  async remove(id) {
    const orders = load().filter(o => o.id !== id);
    save(orders);
  },
  async reset() {
    localStorage.removeItem(STORAGE_KEY);
    return load();
  },
};
