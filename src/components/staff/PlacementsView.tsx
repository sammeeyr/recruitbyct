import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StaffShell } from './StaffShell';
import { daysDiff, formatDate, formatNaira } from '../../utils/helpers';
import { Placement } from '../../types';
import { CandidateOnboardingModal } from './onboarding/CandidateOnboardingModal';
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Calendar,
  CheckSquare,
  Sliders,
  Sparkles,
  Send,
  UserCheck,
  Search,
  Filter,
  Check,
  Briefcase,
  Building,
  Award,
  ArrowRight,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

export const PlacementsView: React.FC = () => {
  const {
    placements,
    clients,
    jobs,
    updatePlacementInvoice,
    openReplacementSearch,
    updatePlacementOnboardingTasks,
    updatePlacementOnboardingMilestones,
    updatePlacementOnboardingEvents,
    updateJobOnboardingTemplate,
    sendOnboardingWelcomeAlert,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'onboarding' | 'billing'>('onboarding');
  const [selectedPlacement, setSelectedPlacement] = useState<Placement | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'probation' | 'completed'>('all');

  const [activePaystackInvoice, setActivePaystackInvoice] = useState<{
    id: string;
    url: string;
    ref: string;
    amount: number;
  } | null>(null);

  const generatePaystackInvoice = async (p: Placement) => {
    const client = clients.find(c => c.id === p.clientId);
    const feePercent = client ? client.fee : 15;
    const feeAmount = (p.salary * 12 * feePercent) / 100;
    const invoiceRef = `INV-CTC-${p.id}`;
    const payUrl = `https://checkout.paystack.com/pay-${invoiceRef.toLowerCase()}`;

    setActivePaystackInvoice({
      id: p.id,
      url: payUrl,
      ref: invoiceRef,
      amount: feeAmount
    });

    if (p.invoice === 'Draft') {
      updatePlacementInvoice(p.id, 'Sent');
    }

    try {
      await navigator.clipboard.writeText(payUrl);
      showToast(`Paystack invoice ${invoiceRef} (₦${feeAmount.toLocaleString()}) created & checkout link copied!`);
    } catch {
      showToast(`Paystack invoice generated: ${invoiceRef} (₦${feeAmount.toLocaleString()})`);
    }
  };

  // Filtered placements
  const filteredPlacements = useMemo(() => {
    return placements.filter(p => {
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        (clients.find(c => c.id === p.clientId)?.name || '').toLowerCase().includes(q);

      if (!matchesQuery) return false;

      const probDaysLeft = p.onboarding?.events
        ? daysDiff(p.onboarding.events.probationEndDate)
        : p.guarantee - (-daysDiff(p.start));

      if (filterStatus === 'active') {
        return p.status === 'active';
      }
      if (filterStatus === 'probation') {
        return p.status === 'active' && probDaysLeft > 0;
      }
      if (filterStatus === 'completed') {
        return p.status === 'active' && probDaysLeft <= 0;
      }
      return true;
    });
  }, [placements, clients, searchQuery, filterStatus]);

  // Overall KPI statistics
  const totalPlacementFees = useMemo(() => {
    return placements.reduce((acc, p) => {
      const client = clients.find(c => c.id === p.clientId);
      const feePercent = client ? client.fee : 15;
      return acc + (p.salary * 12 * feePercent) / 100;
    }, 0);
  }, [placements, clients]);

  const activeOnboardingCount = placements.filter(p => p.status === 'active').length;
  const inProbationCount = placements.filter(p => {
    const daysLeft = p.onboarding?.events
      ? daysDiff(p.onboarding.events.probationEndDate)
      : p.guarantee - (-daysDiff(p.start));
    return p.status === 'active' && daysLeft > 0;
  }).length;

  return (
    <StaffShell
      title="Candidate Onboarding & Placement Management"
      sub="Track and manage every new hire throughout their employment experience, from offer letter to onboarding, probation, and beyond."
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className={`pill ${activeTab === 'onboarding' ? 'active' : ''}`}
            onClick={() => setActiveTab('onboarding')}
            style={{ fontSize: '13px' }}
          >
            <UserCheck size={14} /> Onboarding Pipeline
          </button>
          <button
            type="button"
            className={`pill ${activeTab === 'billing' ? 'active' : ''}`}
            onClick={() => setActiveTab('billing')}
            style={{ fontSize: '13px' }}
          >
            <CreditCard size={14} /> Placements & Billing
          </button>
        </div>
      }
    >
      {/* Top Operational Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
          marginBottom: '24px'
        }}
      >
        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span className="xs muted caps" style={{ fontWeight: 600 }}>Total Placed Candidates</span>
            <UserCheck size={16} style={{ color: '#0284C7' }} />
          </div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#0284C7' }}>
            {placements.length}
          </div>
          <span className="xs muted" style={{ marginTop: '4px', display: 'block' }}>
            {activeOnboardingCount} active hires currently managed
          </span>
        </div>

        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span className="xs muted caps" style={{ fontWeight: 600 }}>Active Onboarding Steps</span>
            <CheckSquare size={16} style={{ color: '#10B981' }} />
          </div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#10B981' }}>
            {activeOnboardingCount}
          </div>
          <span className="xs muted" style={{ marginTop: '4px', display: 'block' }}>
            Custom milestone checklist tracking
          </span>
        </div>

        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span className="xs muted caps" style={{ fontWeight: 600 }}>In Probation Period</span>
            <Clock size={16} style={{ color: '#F59E0B' }} />
          </div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#F59E0B' }}>
            {inProbationCount}
          </div>
          <span className="xs muted" style={{ marginTop: '4px', display: 'block' }}>
            60 to 90-day evaluation tracking
          </span>
        </div>

        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span className="xs muted caps" style={{ fontWeight: 600 }}>Placement Fee Volume</span>
            <CreditCard size={16} style={{ color: '#38BDF8' }} />
          </div>
          <div style={{ fontSize: '24px', fontWeight: 800, color: '#38BDF8' }}>
            {formatNaira(totalPlacementFees)}
          </div>
          <span className="xs muted" style={{ marginTop: '4px', display: 'block' }}>
            Paystack invoicing integration
          </span>
        </div>
      </div>

      {/* Paystack Invoice Alert Banner */}
      {activePaystackInvoice && (
        <div
          className="banner"
          style={{
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px'
          }}
        >
          <div>
            <b>Paystack Invoice Generated:</b> <span className="mono">{activePaystackInvoice.ref}</span> · Amount:{' '}
            <b>{formatNaira(activePaystackInvoice.amount)}</b>
            <div className="xs muted" style={{ marginTop: '2px' }}>
              Checkout URL: <span className="mono">{activePaystackInvoice.url}</span>
            </div>
          </div>
          <div className="row" style={{ gap: '8px' }}>
            <button
              type="button"
              className="btn dark sm"
              onClick={() => {
                navigator.clipboard.writeText(activePaystackInvoice.url);
                showToast('Paystack link copied to clipboard.');
              }}
            >
              Copy Link
            </button>
            <button
              type="button"
              className="btn primary sm"
              onClick={() => {
                updatePlacementInvoice(activePaystackInvoice.id, 'Paid');
                setActivePaystackInvoice(null);
                showToast('Payment confirmed. Invoice marked as Paid.');
              }}
            >
              Mark as Paid
            </button>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => setActivePaystackInvoice(null)}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, maxWidth: '420px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
            />
            <input
              type="text"
              placeholder="Search candidate, role, or client..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 32px',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--surface)',
                color: 'var(--ink)',
                fontSize: '13px'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={14} style={{ color: 'var(--muted)' }} />
          <span className="xs muted">Status:</span>
          {(['all', 'active', 'probation', 'completed'] as const).map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`pill xs ${filterStatus === st ? 'active' : ''}`}
              style={{ textTransform: 'capitalize' }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* TAB 1: ONBOARDING PIPELINE VIEW (Visual Cards)           */}
      {/* ======================================================== */}
      {activeTab === 'onboarding' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '20px'
          }}
        >
          {filteredPlacements.map(p => {
            const client = clients.find(c => c.id === p.clientId);
            const ob = p.onboarding;
            const tasks = ob?.tasks || [];
            const milestones = ob?.milestones || [];
            const events = ob?.events;

            const completedTasks = tasks.filter(t => t.completed).length;
            const totalTasks = tasks.length || 8;
            const taskPct = Math.round((completedTasks / totalTasks) * 100);

            const activeMilestone = milestones.find(m => m.status === 'in_progress') || milestones[0];
            const probDaysLeft = events
              ? daysDiff(events.probationEndDate)
              : p.guarantee - (-daysDiff(p.start));

            const isProbPassed = events?.probationStatus === 'passed' || probDaysLeft <= 0;

            return (
              <div
                key={p.id}
                className="card"
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                }}
              >
                {/* Card Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        fontWeight: 700
                      }}
                    >
                      {p.name.charAt(0)}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>
                        {p.name}
                      </h4>
                      <span className="xs muted" style={{ display: 'block', marginTop: '2px' }}>
                        {p.title} · <strong style={{ color: 'var(--ink)' }}>{client?.name || 'Client'}</strong>
                      </span>
                    </div>
                  </div>

                  <span
                    className="chip"
                    style={{
                      fontSize: '11px',
                      background: isProbPassed ? 'rgba(16, 185, 129, 0.12)' : 'rgba(2, 132, 199, 0.12)',
                      color: isProbPassed ? '#10B981' : '#0284C7',
                      fontWeight: 700
                    }}
                  >
                    {isProbPassed ? 'Probation Cleared' : 'In Probation'}
                  </span>
                </div>

                {/* Stepper Status Badge */}
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#0284C7',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 700
                      }}
                    >
                      {activeMilestone ? activeMilestone.stepNumber : 1}
                    </div>
                    <div>
                      <span className="xs muted caps" style={{ fontSize: '10px', fontWeight: 700, display: 'block' }}>
                        Current Milestone
                      </span>
                      <strong style={{ fontSize: '13px', color: 'var(--ink)' }}>
                        {activeMilestone ? activeMilestone.title : 'Contract signed'}
                      </strong>
                    </div>
                  </div>

                  <span className="xs muted" style={{ fontSize: '11px', fontWeight: 600 }}>
                    Step {activeMilestone ? activeMilestone.stepNumber : 1} of {milestones.length || 5}
                  </span>
                </div>

                {/* Quick Task Checklist Preview */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="xs muted caps" style={{ fontWeight: 700 }}>
                      Onboarding Tasks ({completedTasks}/{totalTasks})
                    </span>
                    <span className="mono xs" style={{ fontWeight: 700, color: '#0284C7' }}>
                      {taskPct}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div style={{ height: '6px', borderRadius: '999px', background: 'var(--line)', overflow: 'hidden', marginBottom: '10px' }}>
                    <div style={{ height: '100%', width: `${taskPct}%`, background: '#0284C7', borderRadius: '999px' }} />
                  </div>

                  {/* Top 3 tasks preview */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {tasks.slice(0, 3).map(t => (
                      <div
                        key={t.id}
                        onClick={() => {
                          const updated = tasks.map(item => item.id === t.id ? { ...item, completed: !item.completed } : item);
                          updatePlacementOnboardingTasks(p.id, updated);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          color: t.completed ? 'var(--ink)' : 'var(--muted)'
                        }}
                      >
                        <div
                          style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '4px',
                            background: t.completed ? '#0284C7' : 'transparent',
                            border: t.completed ? 'none' : '1.5px solid var(--muted)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {t.completed && <Check size={11} color="#fff" strokeWidth={3} />}
                        </div>
                        <span style={{ textDecoration: t.completed ? 'none' : 'none' }}>
                          {t.title}
                        </span>
                      </div>
                    ))}
                    {tasks.length > 3 && (
                      <span className="xs muted" style={{ paddingLeft: '24px' }}>
                        + {tasks.length - 3} more checklist items
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Onboarding Events Metadata */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '8px',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--line)',
                    marginTop: 'auto'
                  }}
                >
                  <div>
                    <span className="xs muted" style={{ fontSize: '11px', display: 'block' }}>First Day</span>
                    <strong style={{ fontSize: '12px' }}>{formatDate(p.start)}</strong>
                  </div>
                  <div>
                    <span className="xs muted" style={{ fontSize: '11px', display: 'block' }}>Probation Countdown</span>
                    <strong style={{ fontSize: '12px', color: probDaysLeft > 0 ? '#F59E0B' : '#10B981' }}>
                      {probDaysLeft > 0 ? `${probDaysLeft} days left` : 'Passed'}
                    </strong>
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  type="button"
                  className="btn primary sm"
                  onClick={() => setSelectedPlacement(p)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    background: '#0284C7'
                  }}
                >
                  <Sliders size={14} /> Open Onboarding Studio
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: PLACEMENTS & PAYSTACK BILLING (Detailed Table)    */}
      {/* ======================================================== */}
      {activeTab === 'billing' && (
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>Placed Candidate</th>
                <th>Client Employer</th>
                <th>Start Date</th>
                <th>Onboarding Progress</th>
                <th className="num">Monthly Pay</th>
                <th className="num">Placement Fee</th>
                <th>Invoice</th>
                <th>Paystack Billing</th>
                <th>Guarantee / Probation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlacements.map(p => {
                const client = clients.find(c => c.id === p.clientId);
                const feePercent = client ? client.fee : 15;
                const feeAmount = (p.salary * 12 * feePercent) / 100;
                const usedDays = -daysDiff(p.start);
                const remainingDays = p.guarantee - usedDays;
                const progressPct = Math.max(
                  0,
                  Math.min(100, (usedDays / p.guarantee) * 100)
                );

                const ob = p.onboarding;
                const completedTasks = ob?.tasks.filter(t => t.completed).length || 6;
                const totalTasks = ob?.tasks.length || 8;
                const activeMs = ob?.milestones.find(m => m.status === 'in_progress');

                return (
                  <tr key={p.id}>
                    <td>
                      <b>{p.name}</b>
                      <div className="muted xs">{p.title}</div>
                    </td>
                    <td>{client?.name}</td>
                    <td>{formatDate(p.start)}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span
                          className="chip"
                          style={{
                            fontSize: '11px',
                            background: 'rgba(2, 132, 199, 0.1)',
                            color: '#0284C7',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <CheckSquare size={11} /> {completedTasks}/{totalTasks} Tasks
                        </span>
                        <span className="xs muted" style={{ fontSize: '11px' }}>
                          {activeMs ? `Step ${activeMs.stepNumber}: ${activeMs.title}` : 'Step 4: Training'}
                        </span>
                      </div>
                    </td>
                    <td className="num">{formatNaira(p.salary)}</td>
                    <td className="num">
                      <b>{formatNaira(feeAmount)}</b>
                      <div className="muted xs">
                        {feePercent}% of {formatNaira(p.salary * 12)}
                      </div>
                    </td>
                    <td>
                      <label className="sr" htmlFor={`inv-${p.id}`}>
                        Invoice status
                      </label>
                      <select
                        id={`inv-${p.id}`}
                        value={p.invoice}
                        onChange={e =>
                          updatePlacementInvoice(
                            p.id,
                            e.target.value as Placement['invoice']
                          )
                        }
                        style={{ minWidth: '100px' }}
                      >
                        <option value="Draft">Draft</option>
                        <option value="Sent">Sent</option>
                        <option value="Paid">Paid</option>
                        <option value="Overdue">Overdue</option>
                      </select>
                    </td>
                    <td>
                      {p.invoice === 'Paid' ? (
                        <span className="chip good" style={{ gap: '4px' }}>
                          <CheckCircle2 size={12} /> Paid
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="btn ghost sm"
                          style={{ gap: '6px', fontSize: '12px', minHeight: '30px' }}
                          onClick={() => generatePaystackInvoice(p)}
                        >
                          <CreditCard size={13} /> Paystack Link
                        </button>
                      )}
                    </td>
                    <td style={{ minWidth: '140px' }}>
                      {p.status === 'left' ? (
                        <>
                          <span className="chip red">Left on day {p.leftDay}</span>
                          <div>
                            <button
                              type="button"
                              className="linkbtn xs"
                              onClick={() => openReplacementSearch(p.id)}
                              style={{ marginTop: '4px' }}
                            >
                              Open replacement search
                            </button>
                          </div>
                        </>
                      ) : usedDays < 0 ? (
                        <span className="chip">Not started</span>
                      ) : remainingDays < 0 ? (
                        <span className="chip good">Guarantee ended</span>
                      ) : (
                        <>
                          <div
                            className={`progress ${remainingDays <= 14 ? 'warn' : ''}`}
                            role="img"
                            aria-label={`${remainingDays} days of guarantee left`}
                          >
                            <u style={{ width: `${progressPct}%` }} />
                          </div>
                          <span className="xs muted">{remainingDays} days left</span>
                        </>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() => setSelectedPlacement(p)}
                        style={{ fontSize: '12px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Sliders size={13} /> Onboarding
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ======================================================== */}
      {/* CANDIDATE ONBOARDING STUDIO MODAL                        */}
      {/* ======================================================== */}
      {selectedPlacement && (
        <CandidateOnboardingModal
          placement={selectedPlacement}
          clientName={clients.find(c => c.id === selectedPlacement.clientId)?.name}
          onUpdateTasks={tasks => {
            updatePlacementOnboardingTasks(selectedPlacement.id, tasks);
            setSelectedPlacement(prev => prev ? {
              ...prev,
              onboarding: {
                ...(prev.onboarding || {} as any),
                tasks,
                lastUpdated: new Date().toISOString()
              }
            } : null);
          }}
          onUpdateMilestones={milestones => {
            updatePlacementOnboardingMilestones(selectedPlacement.id, milestones);
            setSelectedPlacement(prev => prev ? {
              ...prev,
              onboarding: {
                ...(prev.onboarding || {} as any),
                milestones,
                lastUpdated: new Date().toISOString()
              }
            } : null);
          }}
          onUpdateEvents={events => {
            updatePlacementOnboardingEvents(selectedPlacement.id, events);
            setSelectedPlacement(prev => prev ? {
              ...prev,
              start: events.startingDate || prev.start,
              onboarding: {
                ...(prev.onboarding || {} as any),
                events: { ...(prev.onboarding?.events || {} as any), ...events },
                lastUpdated: new Date().toISOString()
              }
            } : null);
          }}
          onSaveJobTemplate={(jobId, milestones, tasks) => {
            updateJobOnboardingTemplate(jobId, milestones, tasks);
          }}
          onSendWelcomeNotification={p => {
            sendOnboardingWelcomeAlert(p);
          }}
          onClose={() => setSelectedPlacement(null)}
        />
      )}
    </StaffShell>
  );
};
