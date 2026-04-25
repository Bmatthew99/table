import React from 'react';
import { Chip, ColorChip } from './Badge';
import { IconDownload } from './icons';
import { COLORS, STATUSES, SOURCES } from '../data/dictionaries';

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${mm}/${dd}`;
}

export function OrderRow({ order, onEdit }) {
  const sourceStyle = SOURCES[order.source] || { bg: '#eee', color: '#333' };
  const statusStyle = STATUSES[order.status] || { bg: '#eee', color: '#333' };
  const colorHex = COLORS[order.color]?.hex;

  return (
    <tr className={order.highlight ? 'order-row highlight' : 'order-row'} onClick={() => onEdit(order)}>
      <td className="col-num">{order.id}</td>

      <td>
        {order.source && <Chip bg={sourceStyle.bg} color={sourceStyle.color}>{order.source}</Chip>}
      </td>

      <td className="col-date">
        <div>{fmtDate(order.dateStart)}</div>
        <div className="muted">{fmtDate(order.dateEnd)}</div>
      </td>

      <td className="col-customer">{order.customerName}</td>

      <td>{order.productName && <Chip>{order.productName}</Chip>}</td>

      <td className="col-pers">
        {order.personalization?.map((p, i) => (
          <div key={i} className="pers-row">
            {p.label && <div className="pers-label">{p.label}</div>}
            <Chip>{p.value}</Chip>
          </div>
        ))}
      </td>

      <td>{order.color && <ColorChip name={order.color} hex={colorHex} />}</td>

      <td>{order.size && <Chip>{order.size}</Chip>}</td>

      <td>{order.design && <Chip>{order.design}</Chip>}</td>

      <td className="col-add">
        {order.additionalProducts?.map((a, i) => (
          <div key={i} className="add-row">
            <div className="muted small">{a.type}</div>
            <Chip>{a.value}</Chip>
          </div>
        ))}
      </td>

      <td className="col-recipient">
        {order.recipient?.name && <div className="strong">{order.recipient.name}</div>}
        {order.recipient?.address && <div className="muted small">{order.recipient.address}</div>}
      </td>

      <td>
        {order.pdfUrl ? (
          <a className="chip pdf-chip" href={order.pdfUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>
            pdf <IconDownload />
          </a>
        ) : (
          <span className="chip pdf-chip muted">pdf</span>
        )}
      </td>

      <td>
        {order.status && <Chip bg={statusStyle.bg} color={statusStyle.color}>{order.status}</Chip>}
      </td>

      <td className="col-tracking">{order.tracking}</td>

      <td className="col-mockup">
        {order.mockupUrl
          ? <img src={order.mockupUrl} alt="макет" />
          : <div className="mockup-placeholder" />
        }
      </td>

      <td className="col-actions">
        <button className="icon-btn" title="Завантажити" onClick={e => e.stopPropagation()}>
          <IconDownload />
        </button>
      </td>
    </tr>
  );
}
