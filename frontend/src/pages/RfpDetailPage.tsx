// src/pages/RfpDetailPage.tsx

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';
import type {
  Rfp,
  Invite,
  Proposal,
  RfpComparisonResult,
} from '../types';

export const RfpDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const rfpId = id!;

  const [rfp, setRfp] = useState<Rfp | null>(null);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [comparison, setComparison] = useState<RfpComparisonResult | null>(
    null
  );

  const [vendorIdsInput, setVendorIdsInput] = useState('');
  const [proposalVendorId, setProposalVendorId] = useState('');
  const [proposalText, setProposalText] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAll = async () => {
    try {
      setLoading(true);
      setError(null);
      const [rfpRes, invitesRes, proposalsRes] = await Promise.all([
        api.getRfp(rfpId),
        api.listInvitesForRfp(rfpId),
        api.listProposalsForRfp(rfpId),
      ]);
      setRfp(rfpRes);
      setInvites(invitesRes);
      setProposals(proposalsRes);
      setComparison(null); 
    } catch (err: any) {
      setError(err.message || 'Failed to load RFP details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [rfpId]);

  const handleCreateInvites = async (e: React.FormEvent) => {
    e.preventDefault();
    const ids = vendorIdsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length === 0) return;

    try {
      setError(null);
      const newInvites = await api.createInvitesForRfp(rfpId, ids);
      setInvites((prev) => [...prev, ...newInvites]);
      setVendorIdsInput('');
    } catch (err: any) {
      setError(err.message || 'Failed to create invites');
    }
  };

  const handleSendInvites = async () => {
    try {
      setError(null);
      await api.sendInvitesForRfp(rfpId);
      await loadAll();
    } catch (err: any) {
      setError(err.message || 'Failed to send invites');
    }
  };

  const handleCreateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalVendorId.trim() || !proposalText.trim()) return;

    try {
      setError(null);
      const p = await api.createProposalFromText({
        rfpId,
        vendorId: proposalVendorId.trim(),
        rawText: proposalText.trim(),
      });
      setProposals((prev) => [p, ...prev]);
      setProposalVendorId('');
      setProposalText('');
    } catch (err: any) {
      setError(err.message || 'Failed to create proposal');
    }
  };

  const handleCompare = async () => {
    try {
      setError(null);
      const res = await api.compareRfp(rfpId);
      setComparison(res);
    } catch (err: any) {
      setError(err.message || 'Failed to compare proposals');
    }
  };

  if (!rfp && loading) return <p>Loading...</p>;
  if (!rfp && error) return <p style={{ color: '#b91c1c' }}>Error: {error}</p>;
  if (!rfp) return <p>RFP not found.</p>;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gap: 24 }}>
      <section
        style={{
          background: 'white',
          padding: 16,
          borderRadius: 8,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <h2 style={{ marginBottom: 4 }}>{rfp.title || '(Untitled RFP)'}</h2>
        <p
          style={{
            fontSize: 14,
            color: '#4b5563',
            whiteSpace: 'pre-wrap',
          }}
        >
          {rfp.description}
        </p>
      </section>

      {error && (
        <p style={{ color: '#b91c1c', marginTop: -12 }}>Error: {error}</p>
      )}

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
          <h3>Vendor Invites</h3>
          <button
            onClick={handleSendInvites}
            style={{
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            Send Invites (Email)
          </button>
        </div>

        <form
          onSubmit={handleCreateInvites}
          style={{ display: 'grid', gap: 8, marginBottom: 16 }}
        >
          <label style={{ fontSize: 13, color: '#4b5563' }}>
            Vendor IDs (comma separated)
          </label>
          <input
            placeholder="vendor-id-1, vendor-id-2"
            value={vendorIdsInput}
            onChange={(e) => setVendorIdsInput(e.target.value)}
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
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            Add Invites
          </button>
        </form>

        {invites.length === 0 && (
          <p style={{ fontSize: 14 }}>No invites yet.</p>
        )}

        {invites.length > 0 && (
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
            }}
          >
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Vendor
                </th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Sent At
                </th>
              </tr>
            </thead>
            <tbody>
              {invites.map((inv) => (
                <tr key={inv.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '4px 8px' }}>
                    {inv.vendorName || inv.vendorId}
                  </td>
                  <td style={{ padding: '4px 8px' }}>{inv.status}</td>
                  <td style={{ padding: '4px 8px' }}>
                    {inv.sentAt ? new Date(inv.sentAt).toLocaleString() : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Proposals */}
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
          <h3>Proposals</h3>
          <button
            onClick={loadAll}
            style={{
              background: '#e5e7eb',
              border: 'none',
              borderRadius: 4,
              padding: '4px 8px',
              cursor: 'pointer',
              fontSize: 12,
            }}
          >
            Refresh
          </button>
        </div>

        <form
          onSubmit={handleCreateProposal}
          style={{ display: 'grid', gap: 8, marginBottom: 16 }}
        >
          <input
            placeholder="Vendor ID (must match an existing vendor)"
            value={proposalVendorId}
            onChange={(e) => setProposalVendorId(e.target.value)}
            style={{
              padding: 8,
              borderRadius: 4,
              border: '1px solid #d1d5db',
            }}
          />
          <textarea
            placeholder="Paste vendor's email/proposal text here..."
            value={proposalText}
            onChange={(e) => setProposalText(e.target.value)}
            rows={5}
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
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            Add Proposal (AI-parse)
          </button>
        </form>

        {proposals.length === 0 && (
          <p style={{ fontSize: 14 }}>No proposals yet.</p>
        )}

        {proposals.length > 0 && (
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
            }}
          >
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Vendor
                </th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Price
                </th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Delivery (days)
                </th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Payment
                </th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  Warranty
                </th>
                <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                  AI Summary
                </th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '4px 8px' }}>
                    {p.vendorName || p.vendorId}
                  </td>
                  <td style={{ padding: '4px 8px' }}>
                    {p.totalPrice != null
                      ? `${p.totalPrice} ${p.currency || ''}`
                      : '-'}
                  </td>
                  <td style={{ padding: '4px 8px' }}>
                    {p.deliveryDays ?? '-'}
                  </td>
                  <td style={{ padding: '4px 8px' }}>
                    {p.paymentTerms || '-'}
                  </td>
                  <td style={{ padding: '4px 8px' }}>
                    {p.warrantyTerms || '-'}
                  </td>
                  <td style={{ padding: '4px 8px', maxWidth: 280 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                      }}
                    >
                      {p.aiSummary || p.rawText.slice(0, 120) + '...'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
          <h3>Comparison & Recommendation</h3>
          <button
            onClick={handleCompare}
            style={{
              background: '#7c3aed',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            Compare Proposals (AI)
          </button>
        </div>

        {!comparison && (
          <p style={{ fontSize: 14 }}>
            Click &quot;Compare Proposals&quot; to get AI-powered recommendation.
          </p>
        )}

        {comparison && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div
              style={{
                background: '#eff6ff',
                padding: 12,
                borderRadius: 6,
                border: '1px solid #bfdbfe',
              }}
            >
              <h4 style={{ marginBottom: 4 }}>Summary</h4>
              <p
                style={{
                  fontSize: 14,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {comparison.summary}
              </p>
            </div>

            <div
              style={{
                background: '#ecfdf5',
                padding: 12,
                borderRadius: 6,
                border: '1px solid #bbf7d0',
              }}
            >
              <h4 style={{ marginBottom: 4 }}>Recommendation</h4>
              <p
                style={{
                  fontSize: 14,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {comparison.recommendation}
              </p>
            </div>

            {comparison.items.length > 0 && (
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 13,
                }}
              >
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                      Vendor
                    </th>
                    <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                      Price
                    </th>
                    <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                      Delivery
                    </th>
                    <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                      Payment
                    </th>
                    <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                      Warranty
                    </th>
                    <th style={{ padding: '4px 8px', textAlign: 'left' }}>
                      AI Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.items.map((item) => (
                    <tr
                      key={item.vendorId}
                      style={{ borderBottom: '1px solid #f3f4f6' }}
                    >
                      <td style={{ padding: '4px 8px' }}>
                        {item.vendorName || item.vendorId}
                      </td>
                      <td style={{ padding: '4px 8px' }}>
                        {item.totalPrice != null
                          ? `${item.totalPrice} ${item.currency || ''}`
                          : '-'}
                      </td>
                      <td style={{ padding: '4px 8px' }}>
                        {item.deliveryDays ?? '-'}
                      </td>
                      <td style={{ padding: '4px 8px' }}>
                        {item.paymentTerms || '-'}
                      </td>
                      <td style={{ padding: '4px 8px' }}>
                        {item.warrantyTerms || '-'}
                      </td>
                      <td style={{ padding: '4px 8px' }}>
                        {item.aiScore != null ? `${item.aiScore}/100` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
