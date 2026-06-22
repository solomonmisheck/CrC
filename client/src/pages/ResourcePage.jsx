import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client.js';
import { MODULES } from '../config/modules.js';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';

// Read a possibly-dotted/relation field value for display in the table.
const display = (row, col) => {
  let v = col.key.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), row);
  if (v == null || v === '') return '—';
  if (col.type === 'date') return new Date(v).toLocaleDateString();
  if (col.type === 'datetime') return new Date(v).toLocaleString();
  if (col.money) return `${row.currency || '$'} ${Number(v).toLocaleString()}`;
  if (typeof v === 'object') return v.firstName ? `${v.firstName} ${v.lastName}` : v.name || '—';
  return String(v);
};

/**
 * Generic CRUD page. The :module route param selects the config from MODULES,
 * then this component handles list + search + create/edit/delete for it.
 */
export default function ResourcePage() {
  const { module } = useParams();
  const config = MODULES[module];

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // null | {} (new) | row (edit)

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(config.api, { params: { search, limit: 200 } });
      setRows(data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [config.api, search]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (payload) => {
    if (editing?._id) {
      await api.put(`${config.api}/${editing._id}`, payload);
    } else {
      await api.post(config.api, payload);
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete this ${config.singular.toLowerCase()}?`)) return;
    await api.delete(`${config.api}/${row._id}`);
    load();
  };

  if (!config) return <div className="card">Unknown module.</div>;

  return (
    <div>
      <div className="page-head">
        <h1>
          {config.icon} {config.label}
        </h1>
        <button className="btn" onClick={() => setEditing({})}>
          + Add {config.singular}
        </button>
      </div>

      <div className="toolbar">
        <input
          placeholder={`Search ${config.label.toLowerCase()}…`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        {loading ? (
          <div className="loading">Loading…</div>
        ) : rows.length === 0 ? (
          <div className="loading">No records yet. Click “Add {config.singular}”.</div>
        ) : (
          <table>
            <thead>
              <tr>
                {config.columns.map((c) => (
                  <th key={c.key}>{c.label}</th>
                ))}
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row._id}>
                  {config.columns.map((c) => (
                    <td key={c.key}>
                      {c.badge && display(row, c) !== '—' ? (
                        <span className="badge">{display(row, c)}</span>
                      ) : (
                        display(row, c)
                      )}
                    </td>
                  ))}
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button className="btn btn-sm btn-ghost" onClick={() => setEditing(row)}>
                      Edit
                    </button>{' '}
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(row)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing !== null && (
        <Modal
          title={`${editing._id ? 'Edit' : 'Add'} ${config.singular}`}
          onClose={() => setEditing(null)}
        >
          <ResourceForm
            fields={config.fields}
            initial={editing._id ? editing : {}}
            onSubmit={handleSave}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}
