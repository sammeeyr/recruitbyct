import React, { useState } from 'react';
import { Placement } from '../../../types';
import {
  OnboardingTask,
  OnboardingMilestone,
  OnboardingEvents,
  DEFAULT_ONBOARDING_TASKS,
  DEFAULT_ONBOARDING_MILESTONES,
  createDefaultOnboarding
} from '../../../types/onboarding';
import { JobMilestoneCustomizerModal } from './JobMilestoneCustomizerModal';
import {
  X,
  Check,
  CheckCircle2,
  Calendar,
  Clock,
  Briefcase,
  Building,
  User,
  Sliders,
  Plus,
  Send,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  AlertCircle,
  FileText,
  Laptop,
  HeartHandshake,
  BookOpen,
  Award,
  Trash2
} from 'lucide-react';
import { formatDate, daysDiff } from '../../../utils/helpers';

interface CandidateOnboardingModalProps {
  placement: Placement;
  clientName?: string;
  onUpdateTasks: (tasks: OnboardingTask[]) => void;
  onUpdateMilestones: (milestones: OnboardingMilestone[]) => void;
  onUpdateEvents: (events: Partial<OnboardingEvents>) => void;
  onSaveJobTemplate?: (jobId: string, milestones: OnboardingMilestone[], tasks: OnboardingTask[]) => void;
  onSendWelcomeNotification?: (placement: Placement) => void;
  onClose: () => void;
}

export const CandidateOnboardingModal: React.FC<CandidateOnboardingModalProps> = ({
  placement,
  clientName,
  onUpdateTasks,
  onUpdateMilestones,
  onUpdateEvents,
  onSaveJobTemplate,
  onSendWelcomeNotification,
  onClose
}) => {
  // Ensure placement has onboarding structure
  const initialOnboarding = placement.onboarding || createDefaultOnboarding(placement.start, placement.guarantee);

  const [tasks, setTasks] = useState<OnboardingTask[]>(initialOnboarding.tasks);
  const [milestones, setMilestones] = useState<OnboardingMilestone[]>(initialOnboarding.milestones);
  const [events, setEvents] = useState<OnboardingEvents>(initialOnboarding.events);

  const [showCustomizer, setShowCustomizer] = useState(false);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Toggle checklist task
  const handleToggleTask = (taskId: string) => {
    const nextTasks = tasks.map(t => {
      if (t.id === taskId) {
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : undefined
        };
      }
      return t;
    });

    setTasks(nextTasks);
    onUpdateTasks(nextTasks);

    // Auto-advance milestones based on task completion
    const completedCount = nextTasks.filter(t => t.completed).length;
    const totalCount = nextTasks.length;
    const progressPct = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    // Check if milestones should advance automatically
    if (milestones.length > 0) {
      const stepIdx = Math.min(
        milestones.length - 1,
        Math.floor((completedCount / (totalCount || 1)) * milestones.length)
      );

      const nextMilestones: OnboardingMilestone[] = milestones.map((m, idx): OnboardingMilestone => {
        let status: OnboardingMilestone['status'] = 'pending';
        if (idx < stepIdx) {
          status = 'completed';
        } else if (idx === stepIdx) {
          status = progressPct === 100 ? 'completed' : 'in_progress';
        }
        return { ...m, status };
      });

      setMilestones(nextMilestones);
      onUpdateMilestones(nextMilestones);
    }
  };

  // Quick Add Task
  const handleQuickAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: OnboardingTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      completed: false,
      category: 'other'
    };

    const nextTasks = [...tasks, newTask];
    setTasks(nextTasks);
    onUpdateTasks(nextTasks);
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const handleDeleteTask = (taskId: string) => {
    const nextTasks = tasks.filter(t => t.id !== taskId);
    setTasks(nextTasks);
    onUpdateTasks(nextTasks);
  };

  // Milestone direct status switcher
  const handleSetMilestoneStatus = (milestoneId: string, status: OnboardingMilestone['status']) => {
    const nextMilestones = milestones.map(m => (m.id === milestoneId ? { ...m, status } : m));
    setMilestones(nextMilestones);
    onUpdateMilestones(nextMilestones);
  };

  // Event field changes
  const handleEventChange = <K extends keyof OnboardingEvents>(key: K, value: OnboardingEvents[K]) => {
    const nextEvents = { ...events, [key]: value };
    // If startingDate or probationDays changes, recalculate probationEndDate
    if (key === 'startingDate' || key === 'probationDays') {
      const start = new Date(key === 'startingDate' ? (value as string) : events.startingDate);
      const days = key === 'probationDays' ? (value as number) : events.probationDays;
      const end = new Date(start);
      end.setDate(end.getDate() + Number(days));
      nextEvents.probationEndDate = end.toISOString().split('T')[0];
    }
    setEvents(nextEvents);
    onUpdateEvents(nextEvents);
  };

  // Date calculation helpers
  const startDaysFromNow = daysDiff(events.startingDate);
  const probDaysFromNow = daysDiff(events.probationEndDate);
  const completedTasksCount = tasks.filter(t => t.completed).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 15, 29, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 950,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: 'var(--surface)',
          borderRadius: '18px',
          width: '100%',
          maxWidth: '1080px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.65)',
          border: '1px solid var(--line)',
          overflow: 'hidden'
        }}
      >
        {/* ======================================================== */}
        {/* TOP BAR: CANDIDATE INFO & ACTIONS                        */}
        {/* ======================================================== */}
        <div
          style={{
            padding: '20px 28px',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg)',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                boxShadow: '0 4px 12px rgba(2, 132, 199, 0.35)'
              }}
            >
              {placement.name.charAt(0)}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>{placement.name}</h2>
                <span className="chip good" style={{ fontSize: '11px', padding: '2px 8px' }}>
                  {placement.status === 'active' ? 'Active Placement' : 'Departed'}
                </span>
                <span
                  style={{
                    background: 'rgba(2, 132, 199, 0.1)',
                    color: '#0284C7',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 700
                  }}
                >
                  Step {milestones.findIndex(m => m.status === 'in_progress') + 1 || milestones.length} of {milestones.length}
                </span>
              </div>
              <div
                className="xs muted"
                style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Briefcase size={12} /> {placement.title}
                </span>
                <span>·</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Building size={12} /> {clientName || 'Client Employer'}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => setShowCustomizer(true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}
              title="Customize milestone steps for this job"
            >
              <Sliders size={14} /> Customize Milestones
            </button>

            {onSendWelcomeNotification && (
              <button
                type="button"
                className="btn primary sm"
                onClick={() => onSendWelcomeNotification(placement)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}
              >
                <Send size={13} /> Send Welcome Alert
              </button>
            )}

            <button
              type="button"
              className="iconbtn"
              onClick={onClose}
              aria-label="Close modal"
              style={{ color: 'var(--muted)' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* ONBOARDING KEY EVENTS BAR                                */}
        {/* ======================================================== */}
        <div
          style={{
            padding: '14px 28px',
            background: 'var(--surface)',
            borderBottom: '1px solid var(--line)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '16px',
            alignItems: 'center'
          }}
        >
          {/* 1. Starting Date */}
          <div style={{ padding: '8px 12px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span className="xs muted caps" style={{ fontWeight: 700 }}>Starting Date (First Day)</span>
              <Calendar size={13} style={{ color: '#0284C7' }} />
            </div>
            <input
              type="date"
              value={events.startingDate}
              onChange={e => handleEventChange('startingDate', e.target.value)}
              style={{
                width: '100%',
                padding: '4px 6px',
                fontSize: '13px',
                fontWeight: 700,
                background: 'transparent',
                border: 'none',
                color: 'var(--ink)'
              }}
            />
            <span className="xs muted" style={{ display: 'block', marginTop: '2px', fontSize: '11px' }}>
              {startDaysFromNow <= 0
                ? `Started ${Math.abs(startDaysFromNow)} days ago`
                : `Starts in ${startDaysFromNow} days`}
            </span>
          </div>

          {/* 2. Probation Period */}
          <div style={{ padding: '8px 12px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span className="xs muted caps" style={{ fontWeight: 700 }}>Probation Period</span>
              <Clock size={13} style={{ color: '#F59E0B' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                min="0"
                max="365"
                value={events.probationDays}
                onChange={e => handleEventChange('probationDays', Number(e.target.value))}
                style={{
                  width: '60px',
                  padding: '4px 6px',
                  fontSize: '13px',
                  fontWeight: 700,
                  background: 'var(--surface)',
                  border: '1px solid var(--line)',
                  borderRadius: '4px',
                  color: 'var(--ink)'
                }}
              />
              <span className="xs" style={{ fontWeight: 600 }}>days ({formatDate(events.probationEndDate)})</span>
            </div>
            <span
              className="xs"
              style={{
                display: 'block',
                marginTop: '4px',
                fontSize: '11px',
                color: probDaysFromNow <= 0 ? '#10B981' : '#F59E0B',
                fontWeight: 600
              }}
            >
              {probDaysFromNow <= 0 ? 'Probation Completed' : `${probDaysFromNow} days remaining`}
            </span>
          </div>

          {/* 3. Probation Status Review */}
          <div style={{ padding: '8px 12px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span className="xs muted caps" style={{ fontWeight: 700 }}>Probation Review Status</span>
              <Award size={13} style={{ color: '#10B981' }} />
            </div>
            <select
              value={events.probationStatus}
              onChange={e => handleEventChange('probationStatus', e.target.value as OnboardingEvents['probationStatus'])}
              style={{
                width: '100%',
                padding: '4px 8px',
                fontSize: '12px',
                fontWeight: 700,
                borderRadius: '4px',
                border: '1px solid var(--line)',
                background: 'var(--surface)',
                color: 'var(--ink)'
              }}
            >
              <option value="in_progress">In Progress</option>
              <option value="passed">Passed / Confirmed</option>
              <option value="extended">Extended</option>
              <option value="failed">Failed / Departed</option>
            </select>
            <span className="xs muted" style={{ display: 'block', marginTop: '4px', fontSize: '11px' }}>
              Guaranteed by agency: {placement.guarantee} days
            </span>
          </div>

          {/* 4. Notice Period / End of Employment */}
          <div style={{ padding: '8px 12px', background: 'var(--bg)', borderRadius: '8px', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span className="xs muted caps" style={{ fontWeight: 700 }}>Notice / Contract Term</span>
              <Briefcase size={13} style={{ color: '#6366F1' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <select
                value={events.contractType}
                onChange={e => handleEventChange('contractType', e.target.value as OnboardingEvents['contractType'])}
                style={{
                  padding: '4px 6px',
                  fontSize: '12px',
                  borderRadius: '4px',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  color: 'var(--ink)'
                }}
              >
                <option value="permanent">Permanent</option>
                <option value="contract">Fixed Contract</option>
                <option value="probationary">Probationary</option>
              </select>
              <span className="xs muted">{events.noticePeriodDays}d Notice</span>
            </div>
            <span className="xs muted" style={{ display: 'block', marginTop: '4px', fontSize: '11px' }}>
              End of Employment tracking
            </span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* DUAL CARD LAYOUT MATCHING SPECIFICATION                  */}
        {/* ======================================================== */}
        <div
          style={{
            padding: '24px 28px',
            overflowY: 'auto',
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '24px',
            alignItems: 'start'
          }}
          className="onboarding-cards-grid"
        >
          {/* ====================================================== */}
          {/* LEFT CARD: ONBOARDING LIST (Checklist items)          */}
          {/* ====================================================== */}
          <div
            style={{
              background: '#FFFFFF',
              color: '#0F172A',
              borderRadius: '16px',
              padding: '26px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '440px'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '24px'
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '22px',
                    fontWeight: 800,
                    margin: 0,
                    color: '#0F172A',
                    letterSpacing: '-0.02em'
                  }}
                >
                  Onboarding List
                </h3>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#64748B',
                    marginTop: '2px',
                    display: 'block'
                  }}
                >
                  {completedTasksCount} of {tasks.length} tasks completed
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsAddingTask(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(2, 132, 199, 0.08)',
                  color: '#0284C7',
                  border: '1px solid rgba(2, 132, 199, 0.25)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Plus size={14} /> Add Task
              </button>
            </div>

            {/* Quick Add Task Form */}
            {isAddingTask && (
              <form
                onSubmit={handleQuickAddTask}
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '16px',
                  padding: '10px',
                  background: '#F8FAFC',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0'
                }}
              >
                <input
                  type="text"
                  placeholder="Task title (e.g. Schedule IT security audit)"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  autoFocus
                  style={{
                    flex: 1,
                    padding: '8px 10px',
                    borderRadius: '6px',
                    border: '1px solid #CBD5E1',
                    fontSize: '13px',
                    color: '#0F172A'
                  }}
                />
                <button
                  type="submit"
                  disabled={!newTaskTitle.trim()}
                  className="btn primary xs"
                  style={{ padding: '6px 12px' }}
                >
                  Save
                </button>
                <button
                  type="button"
                  className="btn ghost xs"
                  onClick={() => setIsAddingTask(false)}
                  style={{ color: '#64748B' }}
                >
                  Cancel
                </button>
              </form>
            )}

            {/* Checklist Grid (2-column layout matching image) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                columnGap: '20px',
                rowGap: '16px'
              }}
            >
              {tasks.map(task => {
                return (
                  <div
                    key={task.id}
                    onClick={() => handleToggleTask(task.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      userSelect: 'none',
                      padding: '4px 6px',
                      borderRadius: '8px',
                      transition: 'background 0.15s ease'
                    }}
                  >
                    {/* Checkbox box */}
                    <div
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '6px',
                        background: task.completed ? '#0284C7' : '#FFFFFF',
                        border: task.completed ? 'none' : '2px solid #CBD5E1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {task.completed && (
                        <Check size={15} color="#FFFFFF" strokeWidth={3} />
                      )}
                    </div>

                    {/* Task Title */}
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: task.completed ? '#0F172A' : '#334155',
                        lineHeight: 1.3
                      }}
                    >
                      {task.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Progress Bar */}
            <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
              <div
                style={{
                  height: '8px',
                  borderRadius: '999px',
                  background: '#E2E8F0',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${tasks.length > 0 ? (completedTasksCount / tasks.length) * 100 : 0}%`,
                    background: '#0284C7',
                    borderRadius: '999px',
                    transition: 'width 0.3s ease'
                  }}
                />
              </div>
            </div>
          </div>

          {/* ====================================================== */}
          {/* RIGHT CARD: ONBOARDING STEPPER (Timeline matching image)*/}
          {/* ====================================================== */}
          <div
            style={{
              background: '#FFFFFF',
              color: '#0F172A',
              borderRadius: '16px',
              padding: '26px 30px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
              minHeight: '440px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <h3
              style={{
                fontSize: '22px',
                fontWeight: 800,
                margin: '0 0 24px',
                color: '#0F172A',
                letterSpacing: '-0.02em'
              }}
            >
              Onboarding
            </h3>

            {/* Vertical Milestone Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
              {milestones.map((ms, index) => {
                const isCompleted = ms.status === 'completed';
                const isInProgress = ms.status === 'in_progress';
                const isPending = ms.status === 'pending';
                const isLast = index === milestones.length - 1;

                // Color schemes matching the spec image:
                // Completed: green (#16A34A / #22C55E)
                // In progress: vibrant blue (#0284C7 / #2563EB)
                // Pending: light gray (#CBD5E1 / #94A3B8)
                const nodeColor = isCompleted
                  ? '#16A34A'
                  : isInProgress
                  ? '#0284C7'
                  : '#CBD5E1';

                const nextMilestone = !isLast ? milestones[index + 1] : null;
                const lineColor = isCompleted && nextMilestone?.status === 'completed'
                  ? '#16A34A'
                  : isCompleted && nextMilestone?.status === 'in_progress'
                  ? '#0284C7'
                  : '#E2E8F0';

                return (
                  <div key={ms.id} style={{ display: 'flex', minHeight: '64px' }}>
                    {/* Stepper Node Column */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        marginRight: '18px',
                        width: '32px',
                        flexShrink: 0
                      }}
                    >
                      {/* Circle / Icon */}
                      {isCompleted ? (
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            background: '#16A34A',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#FFFFFF',
                            boxShadow: '0 2px 6px rgba(22, 163, 74, 0.35)',
                            flexShrink: 0
                          }}
                        >
                          <Check size={18} strokeWidth={3} />
                        </div>
                      ) : isInProgress ? (
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            background: '#0284C7',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#FFFFFF',
                            fontSize: '14px',
                            fontWeight: 700,
                            boxShadow: '0 2px 8px rgba(2, 132, 199, 0.4)',
                            flexShrink: 0
                          }}
                        >
                          {ms.stepNumber}
                        </div>
                      ) : (
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            background: '#E2E8F0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#94A3B8',
                            fontSize: '14px',
                            fontWeight: 700,
                            flexShrink: 0
                          }}
                        >
                          {ms.stepNumber}
                        </div>
                      )}

                      {/* Connecting line */}
                      {!isLast && (
                        <div
                          style={{
                            width: '2px',
                            flex: 1,
                            background: lineColor,
                            margin: '4px 0'
                          }}
                        />
                      )}
                    </div>

                    {/* Step Title & Details */}
                    <div style={{ paddingTop: '4px', paddingBottom: '16px', flex: 1 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '15px',
                            fontWeight: isCompleted || isInProgress ? 700 : 600,
                            color: isCompleted
                              ? '#16A34A'
                              : isInProgress
                              ? '#0F172A'
                              : '#94A3B8',
                            letterSpacing: '-0.01em'
                          }}
                        >
                          {ms.title}
                        </span>

                        {/* Milestone status switcher */}
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {!isCompleted && (
                            <button
                              type="button"
                              onClick={() => handleSetMilestoneStatus(ms.id, 'completed')}
                              style={{
                                background: 'transparent',
                                border: '1px solid #CBD5E1',
                                borderRadius: '6px',
                                padding: '2px 6px',
                                fontSize: '11px',
                                fontWeight: 600,
                                color: '#16A34A',
                                cursor: 'pointer'
                              }}
                            >
                              Mark Done
                            </button>
                          )}
                          {isCompleted && (
                            <button
                              type="button"
                              onClick={() => handleSetMilestoneStatus(ms.id, 'in_progress')}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                padding: '2px 4px',
                                fontSize: '11px',
                                color: '#94A3B8',
                                cursor: 'pointer'
                              }}
                            >
                              Reopen
                            </button>
                          )}
                        </div>
                      </div>

                      {ms.description && (
                        <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#64748B' }}>
                          {ms.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stepper Action Button */}
            <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
              <button
                type="button"
                className="btn primary sm"
                onClick={() => {
                  const inProgIdx = milestones.findIndex(m => m.status === 'in_progress');
                  if (inProgIdx !== -1) {
                    const next = [...milestones];
                    next[inProgIdx].status = 'completed';
                    if (inProgIdx + 1 < next.length) {
                      next[inProgIdx + 1].status = 'in_progress';
                    }
                    setMilestones(next);
                    onUpdateMilestones(next);
                  }
                }}
                disabled={!milestones.some(m => m.status === 'in_progress')}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  background: '#0284C7'
                }}
              >
                <CheckCircle2 size={15} /> Advance to Next Milestone
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* FOOTER                                                   */}
        {/* ======================================================== */}
        <div
          style={{
            padding: '14px 28px',
            borderTop: '1px solid var(--line)',
            background: 'var(--bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div className="xs muted">
            All onboarding updates, milestone progress, and probation dates sync live with Neon Postgres.
          </div>
          <button type="button" className="btn sm" onClick={onClose}>
            Done & Save
          </button>
        </div>
      </div>

      {/* Sub-modal: Customize Milestones for this Job */}
      {showCustomizer && (
        <JobMilestoneCustomizerModal
          jobTitle={placement.title}
          clientName={clientName}
          initialMilestones={milestones}
          initialTasks={tasks}
          onSave={(updatedMilestones, updatedTasks, saveAsTemplate) => {
            setMilestones(updatedMilestones);
            setTasks(updatedTasks);
            onUpdateMilestones(updatedMilestones);
            onUpdateTasks(updatedTasks);
            if (saveAsTemplate && onSaveJobTemplate && placement.jobId) {
              onSaveJobTemplate(placement.jobId, updatedMilestones, updatedTasks);
            }
            setShowCustomizer(false);
          }}
          onClose={() => setShowCustomizer(false)}
        />
      )}
    </div>
  );
};
