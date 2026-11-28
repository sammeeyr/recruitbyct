import React, { useState } from 'react';
import { OnboardingMilestone, OnboardingTask, DEFAULT_ONBOARDING_MILESTONES, DEFAULT_ONBOARDING_TASKS } from '../../../types/onboarding';
import {
  X,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  Sliders,
  Sparkles,
  RotateCcw,
  Save,
  HelpCircle
} from 'lucide-react';

interface JobMilestoneCustomizerModalProps {
  jobTitle: string;
  clientName?: string;
  initialMilestones: OnboardingMilestone[];
  initialTasks?: OnboardingTask[];
  onSave: (milestones: OnboardingMilestone[], tasks: OnboardingTask[], saveAsJobTemplate: boolean) => void;
  onClose: () => void;
}

export const JobMilestoneCustomizerModal: React.FC<JobMilestoneCustomizerModalProps> = ({
  jobTitle,
  clientName,
  initialMilestones,
  initialTasks = [],
  onSave,
  onClose
}) => {
  const [milestones, setMilestones] = useState<OnboardingMilestone[]>(() =>
    initialMilestones && initialMilestones.length > 0
      ? JSON.parse(JSON.stringify(initialMilestones))
      : JSON.parse(JSON.stringify(DEFAULT_ONBOARDING_MILESTONES))
  );

  const [tasks, setTasks] = useState<OnboardingTask[]>(() =>
    initialTasks && initialTasks.length > 0
      ? JSON.parse(JSON.stringify(initialTasks))
      : JSON.parse(JSON.stringify(DEFAULT_ONBOARDING_TASKS))
  );

  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDesc, setNewMilestoneDesc] = useState('');
  const [saveAsTemplate, setSaveAsTemplate] = useState(true);
  const [activeTab, setActiveTab] = useState<'milestones' | 'tasks'>('milestones');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<OnboardingTask['category']>('documentation');

  // Milestone Actions
  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneTitle.trim()) return;

    const newMs: OnboardingMilestone = {
      id: `ms-${Date.now()}`,
      stepNumber: milestones.length + 1,
      title: newMilestoneTitle.trim(),
      description: newMilestoneDesc.trim() || undefined,
      status: 'pending'
    };

    setMilestones(prev => [...prev, newMs]);
    setNewMilestoneTitle('');
    setNewMilestoneDesc('');
  };

  const handleRemoveMilestone = (id: string) => {
    if (milestones.length <= 1) return;
    setMilestones(prev => {
      const filtered = prev.filter(m => m.id !== id);
      return filtered.map((m, idx) => ({ ...m, stepNumber: idx + 1 }));
    });
  };

  const handleMoveMilestone = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= milestones.length) return;

    const updated = [...milestones];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;

    setMilestones(updated.map((m, idx) => ({ ...m, stepNumber: idx + 1 })));
  };

  const handleUpdateMilestoneTitle = (id: string, title: string) => {
    setMilestones(prev => prev.map(m => (m.id === id ? { ...m, title } : m)));
  };

  // Task Actions
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: OnboardingTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      completed: false,
      category: newTaskCategory
    };

    setTasks(prev => [...prev, newTask]);
    setNewTaskTitle('');
  };

  const handleRemoveTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleResetToDefaults = () => {
    if (window.confirm('Reset milestones and checklist tasks to Manatal standard defaults?')) {
      setMilestones(JSON.parse(JSON.stringify(DEFAULT_ONBOARDING_MILESTONES)));
      setTasks(JSON.parse(JSON.stringify(DEFAULT_ONBOARDING_TASKS)));
    }
  };

  const handleSubmit = () => {
    onSave(milestones, tasks, saveAsTemplate);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: 'var(--surface)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          border: '1px solid var(--line)',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(2, 132, 199, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0284C7'
                }}
              >
                <Sliders size={18} />
              </div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>
                Customize Onboarding Milestones
              </h2>
            </div>
            <p className="xs muted" style={{ margin: '4px 0 0', paddingLeft: '40px' }}>
              Configure custom progression steps and onboarding tasks for <strong>{jobTitle}</strong>
              {clientName ? ` · ${clientName}` : ''}
            </p>
          </div>
          <button
            type="button"
            className="iconbtn"
            onClick={onClose}
            aria-label="Close customizer"
            style={{ color: 'var(--muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            padding: '12px 24px',
            borderBottom: '1px solid var(--line)',
            background: 'var(--surface)'
          }}
        >
          <button
            type="button"
            className={`pill ${activeTab === 'milestones' ? 'active' : ''}`}
            onClick={() => setActiveTab('milestones')}
            style={{ fontSize: '13px' }}
          >
            Milestone Timeline ({milestones.length} steps)
          </button>
          <button
            type="button"
            className={`pill ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
            style={{ fontSize: '13px' }}
          >
            Onboarding Checklist ({tasks.length} items)
          </button>
          <button
            type="button"
            className="btn ghost xs"
            onClick={handleResetToDefaults}
            style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}
            title="Reset to default Manatal template"
          >
            <RotateCcw size={12} /> Reset to Defaults
          </button>
        </div>

        {/* Body */}
        <div
          style={{
            padding: '20px 24px',
            overflowY: 'auto',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {/* TAB 1: MILESTONES */}
          {activeTab === 'milestones' && (
            <>
              <div
                style={{
                  background: 'rgba(2, 132, 199, 0.06)',
                  border: '1px solid rgba(2, 132, 199, 0.2)',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  fontSize: '12px',
                  lineHeight: '1.5',
                  color: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px'
                }}
              >
                <Sparkles size={16} style={{ color: '#0284C7', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong>Milestones reflect high-level candidate journey stages</strong>.
                  Reorder them to mirror your hiring process. When tasks are marked complete, the stepper advances.
                </div>
              </div>

              {/* Milestone List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {milestones.map((ms, idx) => (
                  <div
                    key={ms.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 14px',
                      background: 'var(--bg)',
                      border: '1px solid var(--line)',
                      borderRadius: '10px'
                    }}
                  >
                    <span
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: '#0284C7',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 700,
                        flexShrink: 0
                      }}
                    >
                      {ms.stepNumber}
                    </span>

                    <input
                      type="text"
                      value={ms.title}
                      onChange={e => handleUpdateMilestoneTitle(ms.id, e.target.value)}
                      style={{
                        flex: 1,
                        padding: '6px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--line)',
                        background: 'var(--surface)',
                        color: 'var(--ink)',
                        fontSize: '13px',
                        fontWeight: 600
                      }}
                    />

                    {/* Move controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <button
                        type="button"
                        className="iconbtn xs"
                        disabled={idx === 0}
                        onClick={() => handleMoveMilestone(idx, 'up')}
                        title="Move Up"
                        style={{ opacity: idx === 0 ? 0.3 : 1 }}
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="iconbtn xs"
                        disabled={idx === milestones.length - 1}
                        onClick={() => handleMoveMilestone(idx, 'down')}
                        title="Move Down"
                        style={{ opacity: idx === milestones.length - 1 ? 0.3 : 1 }}
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="iconbtn xs"
                        onClick={() => handleRemoveMilestone(ms.id)}
                        disabled={milestones.length <= 1}
                        title="Remove Milestone"
                        style={{ color: 'var(--red)', opacity: milestones.length <= 1 ? 0.3 : 1 }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Milestone Form */}
              <form
                onSubmit={handleAddMilestone}
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginTop: '6px',
                  padding: '12px',
                  background: 'var(--bg)',
                  border: '1px dashed var(--line)',
                  borderRadius: '10px'
                }}
              >
                <input
                  type="text"
                  placeholder="New milestone name (e.g. 30-Day Performance Check)"
                  value={newMilestoneTitle}
                  onChange={e => setNewMilestoneTitle(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--line)',
                    background: 'var(--surface)',
                    color: 'var(--ink)',
                    fontSize: '13px'
                  }}
                />
                <button
                  type="submit"
                  disabled={!newMilestoneTitle.trim()}
                  className="btn primary sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
                >
                  <Plus size={14} /> Add Step
                </button>
              </form>
            </>
          )}

          {/* TAB 2: CHECKLIST TASKS */}
          {activeTab === 'tasks' && (
            <>
              <p className="xs muted" style={{ margin: 0 }}>
                Tasks represent the concrete items on the <strong>Onboarding List</strong> (contracts, equipment, insurance, orientation) that team members complete.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {tasks.map(t => (
                  <div
                    key={t.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      background: 'var(--bg)',
                      border: '1px solid var(--line)',
                      borderRadius: '8px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span
                        className="chip"
                        style={{
                          fontSize: '10px',
                          textTransform: 'uppercase',
                          fontWeight: 700,
                          padding: '2px 6px'
                        }}
                      >
                        {t.category || 'general'}
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>{t.title}</span>
                    </div>
                    <button
                      type="button"
                      className="iconbtn xs"
                      onClick={() => handleRemoveTask(t.id)}
                      style={{ color: 'var(--red)' }}
                      title="Remove task"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Task Form */}
              <form
                onSubmit={handleAddTask}
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginTop: '6px',
                  padding: '12px',
                  background: 'var(--bg)',
                  border: '1px dashed var(--line)',
                  borderRadius: '10px'
                }}
              >
                <input
                  type="text"
                  placeholder="Task title (e.g. Schedule IT Security Briefing)"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--line)',
                    background: 'var(--surface)',
                    color: 'var(--ink)',
                    fontSize: '13px'
                  }}
                />
                <select
                  value={newTaskCategory}
                  onChange={e => setNewTaskCategory(e.target.value as OnboardingTask['category'])}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    border: '1px solid var(--line)',
                    background: 'var(--surface)',
                    color: 'var(--ink)',
                    fontSize: '12px'
                  }}
                >
                  <option value="documentation">Documentation</option>
                  <option value="it_setup">IT Setup</option>
                  <option value="hr_benefits">HR & Benefits</option>
                  <option value="orientation">Orientation</option>
                  <option value="training">Training</option>
                  <option value="probation">Probation</option>
                  <option value="other">Other</option>
                </select>
                <button
                  type="submit"
                  disabled={!newTaskTitle.trim()}
                  className="btn primary sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
                >
                  <Plus size={14} /> Add Task
                </button>
              </form>
            </>
          )}

          {/* Template Scope Toggle */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              background: 'var(--bg)',
              border: '1px solid var(--line)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '8px'
            }}
          >
            <div>
              <strong style={{ fontSize: '13px', display: 'block' }}>Save as Job Order Template</strong>
              <span className="xs muted">
                Apply these milestones and tasks to all future hires for <strong>{jobTitle}</strong>.
              </span>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '8px' }}>
              <input
                type="checkbox"
                checked={saveAsTemplate}
                onChange={e => setSaveAsTemplate(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: '#0284C7' }}
              />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Enable</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg)'
          }}
        >
          <button type="button" className="btn ghost sm" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary sm"
            onClick={handleSubmit}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Save size={14} /> Save Onboarding Milestones
          </button>
        </div>
      </div>
    </div>
  );
};
