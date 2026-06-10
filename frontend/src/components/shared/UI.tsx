import React, { useEffect, useRef, ReactNode } from 'react';
import { RiskLevel, DiagnosticResult } from '../../types';

// ─── LoadingSpinner ───────────────────────────────────────────────
export function LoadingSpinner({ size = 'md', message }: { size?: 'sm' | 'md' | 'lg'; message?: string }) {
  const sizeMap = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <svg
        className={`${sizeMap[size]} animate-spin text-accent`}
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      {message && <p className="text-sm text-[#64748b]">{message}</p>}
    </div>
  );
}

// ─── Toast ────────────────────────────────────────────────────────
interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type = 'info', onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = {
    success: 'bg-emerald-950 border-emerald-700 text-emerald-300',
    error: 'bg-red-950 border-red-700 text-red-300',
    warning: 'bg-yellow-950 border-yellow-700 text-yellow-300',
    info: 'bg-blue-950 border-blue-700 text-blue-300',
  };

  const icons = { success: '✓', error: '✗', warning: '⚠', info: 'ℹ' };

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border text-sm shadow-2xl animate-slide-up ${styles[type]}`}
    >
      <span className="font-bold">{icons[type]}</span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 text-lg leading-none">
        ×
      </button>
    </div>
  );
}

// ─── useToast hook ────────────────────────────────────────────────
export function useToast() {
  const [toasts, setToasts] = React.useState<
    Array<{ id: string; message: string; type: ToastProps['type'] }>
  >([]);

  const show = React.useCallback(
    (message: string, type: ToastProps['type'] = 'info') => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, message, type }]);
    },
    []
  );

  const remove = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const ToastContainer = () => (
    <div className="fixed bottom-5 right-5 z-50 space-y-2">
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => remove(t.id)} />
      ))}
    </div>
  );

  return { show, ToastContainer };
}

// ─── Modal ────────────────────────────────────────────────────────
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  footer?: ReactNode;
}

export function Modal({ open, onClose, title, children, size = 'md', footer }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  const sizeMap = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className={`card rounded-2xl w-full ${sizeMap[size]} max-h-[90vh] flex flex-col animate-slide-up`}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e3a5f] flex-shrink-0">
            <h2 className="text-base font-semibold text-[#e2e8f0]">{title}</h2>
            <button
              onClick={onClose}
              className="text-[#475569] hover:text-[#e2e8f0] text-2xl leading-none p-1"
            >
              ×
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t border-[#1e3a5f] flex-shrink-0">{footer}</div>
        )}
      </div>
    </div>
  );
}

// ─── ConfirmDialog ────────────────────────────────────────────────
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel',
  danger = false, onConfirm, onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm">
      <p className="text-sm text-[#94a3b8] mb-5">{message}</p>
      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="btn-secondary">{cancelLabel}</button>
        <button
          onClick={onConfirm}
          className={danger ? 'btn-danger' : 'btn-primary'}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

// ─── RiskBadge ────────────────────────────────────────────────────
export function RiskBadge({ level }: { level: RiskLevel }) {
  const map: Record<RiskLevel, { bg: string; text: string; border: string; label: string }> = {
    none:     { bg: '#1e293b', text: '#64748b', border: '#334155', label: 'No Risk' },
    low:      { bg: '#052e16', text: '#10b981', border: '#065f46', label: 'Low Risk' },
    moderate: { bg: '#1c1400', text: '#f59e0b', border: '#713f12', label: 'Moderate' },
    high:     { bg: '#1c0a00', text: '#f97316', border: '#7c2d12', label: 'High Risk' },
    critical: { bg: '#1c0000', text: '#ef4444', border: '#7f1d1d', label: '🚨 CRITICAL' },
  };
  const c = map[level] || map.none;
  return (
    <span
      className="text-xs font-medium px-2 py-0.5 rounded-full border"
      style={{ background: c.bg, color: c.text, borderColor: c.border }}
    >
      {c.label}
    </span>
  );
}

// ─── StatusBadge ─────────────────────────────────────────────────
export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    draft: 'bg-slate-800 text-[#64748b] border-slate-700',
    completed: 'bg-blue-950 text-blue-400 border-blue-900',
    reviewed: 'bg-emerald-950 text-emerald-400 border-emerald-900',
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border capitalize ${map[status] || map.draft}`}>
      {status}
    </span>
  );
}

// ─── ConfidenceBadge ─────────────────────────────────────────────
export function ConfidenceBadge({ confidence }: { confidence: DiagnosticResult['confidence'] }) {
  const map = {
    'Very Strong Match': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    'Strong Match':      'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    'Probable':          'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    'Possible':          'bg-orange-500/10 text-orange-400 border-orange-500/30',
    'Very Unlikely':     'bg-red-500/10    text-red-400    border-red-500/30',
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium capitalize ${map[confidence]}`}>
      {confidence}
    </span>
  );
}

// ─── ScoreBar ─────────────────────────────────────────────────────
export function ScoreBar({ score, height = 6 }: { score: number; height?: number }) {
  const color = score >= 75 ? '#10b981' : score >= 55 ? '#f59e0b' : '#ef4444';
  return (
    <div
      className="w-full rounded-full overflow-hidden bg-[#1e3a5f]"
      style={{ height }}
    >
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{ width: `${score}%`, background: color }}
      />
    </div>
  );
}

// ─── ScoreRing ────────────────────────────────────────────────────
export function ScoreRing({ score, size = 64 }: { score: number; size?: number }) {
  const color = score >= 75 ? '#10b981' : score >= 55 ? '#f59e0b' : '#ef4444';
  const r = (size / 2) - 5;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const cx = size / 2;
  const fontSize = size < 50 ? 10 : 12;

  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={cx} cy={cx} r={r} fill="none" stroke="#1e3a5f" strokeWidth="4" />
        <circle
          cx={cx} cy={cx} r={r}
          fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-bold leading-none" style={{ color, fontSize }}>
          {score}%
        </div>
      </div>
    </div>
  );
}

// ─── SeverityDots ─────────────────────────────────────────────────
export function SeverityDots({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < value;
        const color =
          !filled ? '#1e3a5f' :
          value <= 2 ? '#10b981' :
          value <= 3 ? '#f59e0b' :
          value <= 4 ? '#f97316' : '#ef4444';
        return (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-sm transition-colors"
            style={{ background: color }}
          />
        );
      })}
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────
interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon = '📋', title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-4">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-medium text-[#e2e8f0] mb-2">{title}</h3>
      {description && <p className="text-sm text-[#64748b] max-w-sm mb-6">{description}</p>}
      {action && (
        <button onClick={action.onClick} className="btn-primary">
          {action.label}
        </button>
      )}
    </div>
  );
}

// ─── PageHeader ───────────────────────────────────────────────────
interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-semibold text-[#e2e8f0] tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-[#64748b] mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

// ─── InfoCard ─────────────────────────────────────────────────────
interface InfoCardProps {
  label: string;
  value: string | number;
  icon?: string;
  color?: string;
  small?: boolean;
}

export function InfoCard({ label, value, icon, color = '#3b82f6', small = false }: InfoCardProps) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-1">
        {icon && <span className="text-sm">{icon}</span>}
        <span className="text-xs text-[#64748b]">{label}</span>
      </div>
      <div
        className={`font-bold ${small ? 'text-lg' : 'text-2xl'}`}
        style={{ color }}
      >
        {value}
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────
interface Tab {
  id: string;
  label: string;
  icon?: string;
  badge?: number;
}

interface TabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 bg-[#111827] border border-[#1e3a5f] rounded-xl p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
            active === tab.id
              ? 'bg-[#1e3a5f] text-accent'
              : 'text-[#64748b] hover:text-[#94a3b8]'
          }`}
        >
          {tab.icon && <span>{tab.icon}</span>}
          <span>{tab.label}</span>
          {tab.badge !== undefined && tab.badge > 0 && (
            <span className="text-xs bg-accent/20 text-accent rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
              {tab.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
