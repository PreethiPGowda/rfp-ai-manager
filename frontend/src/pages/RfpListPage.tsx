import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import type { Rfp } from '../types';

export const RfpListPage = () => {
  const [rfps, setRfps] = useState<Rfp[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadRfps = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.listRfps();
      setRfps(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load RFPs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRfps();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    try {
      setError(null);
      const res = await api.createRfpFromText({
        title: title.trim() || undefined,
        description: description.trim(),
      });
      setTitle('');
      setDescription('');
      setRfps((prev) => [res, ...prev]);
    } catch (err: any) {
      setError(err.message || 'Failed to create RFP');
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
        <h2 style={{ marginBottom: 8 }}>Create RFP from natural language</h2>
        <p style={{ fontSize: 14, color: '#4b5563', marginBottom: 8 }}>
          Describe what you want to buy. The backend will parse it into a
          structured RFP.
        </p>

        <form onSubmit={handleCreate} style={{ display: 'grid', gap: 8 }}>
          <input
            placeholder="Optional title (e.g. 'Laptops & Monitors Q2')"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <textarea
            placeholder="Describe your procurement needs..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
              resize: 'vertical',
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
            Create RFP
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
          <h2>RFPs</h2>
          <button
            onClick={loadRfps}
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
        {!loading && rfps.length === 0 && <p>No RFPs yet.</p>}

        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {rfps.map((rfp) => (
            <li
              key={rfp.id}
              style={{
                padding: '8px 4px',
                borderBottom: '1px solid #e5e7eb',
              }}
            >
              <Link
                to={`/rfps/${rfp.id}`}
                style={{ color: '#2563eb', textDecoration: 'none' }}
              >
                {rfp.title || '(Untitled RFP)'}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
