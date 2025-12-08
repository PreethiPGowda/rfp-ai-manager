import { useEffect, useState } from 'react';
import { api } from '../api';
import type { Vendor } from '../types';

export const VendorListPage = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    notes: '',
  });

  const loadVendors = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.listVendors();
      setVendors(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load vendors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    try {
      setError(null);
      const v = await api.createVendor({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        companyName: form.companyName.trim() || undefined,
        notes: form.notes.trim() || undefined,
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        companyName: '',
        notes: '',
      });
      setVendors((prev) => [v, ...prev]);
    } catch (err: any) {
      setError(err.message || 'Failed to create vendor');
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gap: 24 }}>
      <section
        style={{
          background: 'white',
          padding: 16,
          borderRadius: 8,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <h2 style={{ marginBottom: 8 }}>Add Vendor</h2>
        <form
          onSubmit={handleCreate}
          style={{ display: 'grid', gap: 8, maxWidth: 500 }}
        >
          <input
            name="name"
            placeholder="Contact or vendor name"
            value={form.name}
            onChange={handleChange}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <input
            name="phone"
            placeholder="Phone (optional)"
            value={form.phone}
            onChange={handleChange}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <input
            name="companyName"
            placeholder="Company name (optional)"
            value={form.companyName}
            onChange={handleChange}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <textarea
            name="notes"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={handleChange}
            rows={3}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <button
            type="submit"
            style={{
              alignSelf: 'flex-start',
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              padding: '8px 16px',
              cursor: 'pointer',
            }}
          >
            Save Vendor
          </button>
        </form>
        {error && (
          <p style={{ color: '#b91c1c', marginTop: 8 }}>Error: {error}</p>
        )}
      </section>

      <section
        style={{
          background: 'white',
          padding: 16,
          borderRadius: 8,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          <h2>Vendors</h2>
          <button
            onClick={loadVendors}
            style={{
              background: '#e5e7eb',
              borderRadius: 4,
              border: 'none',
              padding: '4px 8px',
              cursor: 'pointer',
              fontSize: 12,
            }}
          >
            Refresh
          </button>
        </div>

        {loading && <p>Loading...</p>}
        {!loading && vendors.length === 0 && <p>No vendors yet.</p>}

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 14,
          }}
        >
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '4px 8px' }}>Name</th>
              <th style={{ padding: '4px 8px' }}>Email</th>
              <th style={{ padding: '4px 8px' }}>Company</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '4px 8px' }}>{v.name}</td>
                <td style={{ padding: '4px 8px' }}>{v.email}</td>
                <td style={{ padding: '4px 8px' }}>{v.companyName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};
