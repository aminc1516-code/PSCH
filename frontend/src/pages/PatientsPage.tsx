import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { patientApi, assessmentApi } from '../utils/api';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { Patient } from '../types';
import { format } from 'date-fns';

export default function PatientsPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const { setCurrentPatient, resetSession, setCurrentAssessment, loadFromAssessment } = useAssessmentStore();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [form, setForm] = useState({
    firstName: '', lastName: '', dateOfBirth: '', gender: 'male',
    phone: '', email: '', referralSource: '', notes: '',
    maritalStatus: '', livingArrangement: '', medicalHistory: '', employmentIssues: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const loadPatients = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await patientApi.list({ search, limit: 50 });
      setPatients(data.patients);
    } catch {
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const t = setTimeout(loadPatients, 300);
    return () => clearTimeout(t);
  }, [loadPatients]);

  async function handleCreatePatient() {
    setFormLoading(true);
    setFormError('');
    try {
      await patientApi.create(form);
      setShowForm(false);
      setForm({
        firstName: '', lastName: '', dateOfBirth: '', gender: 'male', phone: '', email: '', referralSource: '', notes: '',
        maritalStatus: '', livingArrangement: '', medicalHistory: '', employmentIssues: '',
      });
      loadPatients();
    } catch {
      setFormError('Failed to create patient. Check all fields.');
    } finally {
      setFormLoading(false);
    }
  }

  async function startNewSession(patient: Patient) {
    setCurrentPatient(patient);
    try {
      const { data } = await assessmentApi.create({ patient: patient._id });
      loadFromAssessment(data);
    } catch {
      resetSession();
      setCurrentPatient(patient);
    }
    navigate('/assessment');
  }

  async function loadLastSession(patient: Patient) {
    setCurrentPatient(patient);
    try {
      const { data } = await assessmentApi.list({ patient: patient._id, limit: 1 });
      if (data.assessments.length > 0) {
        const full = await assessmentApi.get(data.assessments[0]._id);
        loadFromAssessment(full.data);
        navigate('/assessment');
      } else {
        startNewSession(patient);
      }
    } catch {
      startNewSession(patient);
    }
  }

  const riskBadge = (risk: string) => {
    const map: Record<string, string> = {
      none: 'bg-slate-800 text-slate-500',
      low: 'bg-emerald-50 text-emerald-600',
      moderate: 'bg-yellow-50 text-yellow-600',
      high: 'bg-orange-50 text-orange-600',
      critical: 'bg-red-50 text-red-600',
    };
    return map[risk] || map.none;
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="section-header">
        <div>
          <h1 className="page-title">{t.nav.patients}</h1>
          <p className="text-sm text-slate-500 mt-0.5">{patients.length} patients</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <span>+</span> {t.patient.newPatient}
        </button>
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.patient.search}
          className="form-input w-full max-w-sm"
        />
      </div>

      {/* Patient grid */}
      {loading ? (
        <div className="text-center py-16 text-slate-500">
          <div className="text-3xl mb-3">⏳</div>
          <p>{t.common.loading}</p>
        </div>
      ) : patients.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <div className="text-5xl mb-4">👥</div>
          <p className="text-lg mb-2">No patients yet</p>
          <p className="text-sm mb-6">Add your first patient to get started</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            {t.patient.newPatient}
          </button>
        </div>
      ) : (
        <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {patients.map((p) => (
            <div
              key={p._id}
              className={`card p-4 cursor-pointer hover:border-[#cbd5e1] transition-all hover:bg-[#f8fafc] ${
                selectedPatient?._id === p._id ? 'border-blue-500' : ''
              }`}
              onClick={() => setSelectedPatient(selectedPatient?._id === p._id ? null : p)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-medium text-[#0f172a]">
                    {p.firstName} {p.lastName}
                  </div>
                  <div className="text-xs font-mono text-slate-500 mt-0.5">{p.patientId}</div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded capitalize bg-slate-900 text-slate-500">
                  {p.gender}
                </span>
              </div>
              <div className="text-xs text-slate-500 space-y-1">
                <div>
                  DOB: {p.dateOfBirth ? format(new Date(p.dateOfBirth), 'dd MMM yyyy') : '—'}
                </div>
                {p.referralSource && <div>Ref: {p.referralSource}</div>}
                {p.phone && <div>📞 {p.phone}</div>}
              </div>

              {selectedPatient?._id === p._id && (
                <>
                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                    {p.maritalStatus && (
                      <div>
                        <span className="font-semibold">{t.patient.maritalStatus}: </span>
                        <span className="capitalize">{p.maritalStatus}</span>
                      </div>
                    )}
                    {p.livingArrangement && (
                      <div>
                        <span className="font-semibold">{t.patient.livingArrangement}: </span>
                        <span>{p.livingArrangement}</span>
                      </div>
                    )}
                    {p.medicalHistory && (
                      <div>
                        <span className="font-semibold">{t.patient.medicalHistory}: </span>
                        <span>{p.medicalHistory}</span>
                      </div>
                    )}
                    {p.employmentIssues && (
                      <div>
                        <span className="font-semibold">{t.patient.employmentIssues}: </span>
                        <span>{p.employmentIssues}</span>
                      </div>
                    )}
                    {p.notes && (
                      <div className="italic text-slate-400 mt-1">
                        Notes: {p.notes}
                      </div>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200 flex gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); startNewSession(p); }}
                      className="btn-primary flex-1 text-xs py-2"
                    >
                      + New Session
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); loadLastSession(p); }}
                      className="btn-secondary flex-1 text-xs py-2"
                    >
                      Last Session
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentPatient(p);
                        navigate('/progress');
                      }}
                      className="btn-secondary text-xs py-2 px-3"
                      title="View Progress Chart"
                    >
                      📈
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentPatient(p);
                        navigate(`/patients/${p._id}/timeline`);
                      }}
                      className="btn-secondary text-xs py-2 px-3"
                      title="View Interactive Timeline"
                    >
                      📅
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* New Patient Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card rounded-2xl w-full max-w-lg p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#0f172a]">{t.patient.newPatient}</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-slate-500 hover:text-[#0f172a] text-xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">First Name *</label>
                  <input
                    className="form-input"
                    value={form.firstName}
                    onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="form-label">Last Name *</label>
                  <input
                    className="form-input"
                    value={form.lastName}
                    onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">{t.patient.dob} *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={form.dateOfBirth}
                    onChange={(e) => setForm((f) => ({ ...f, dateOfBirth: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="form-label">{t.patient.gender} *</label>
                  <select
                    className="form-input"
                    value={form.gender}
                    onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))}
                  >
                    <option value="male">{t.patient.male}</option>
                    <option value="female">{t.patient.female}</option>
                    <option value="other">{t.patient.other}</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">Phone</label>
                  <input
                    className="form-input"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="form-label">{t.patient.referral}</label>
                  <input
                    className="form-input"
                    value={form.referralSource}
                    onChange={(e) => setForm((f) => ({ ...f, referralSource: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">{t.patient.maritalStatus}</label>
                  <select
                    className="form-input w-full"
                    value={form.maritalStatus}
                    onChange={(e) => setForm((f) => ({ ...f, maritalStatus: e.target.value }))}
                  >
                    <option value="">— Select —</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.patient.livingArrangement}</label>
                  <input
                    className="form-input w-full"
                    placeholder="e.g. Lives alone, with family..."
                    value={form.livingArrangement}
                    onChange={(e) => setForm((f) => ({ ...f, livingArrangement: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="form-label">{t.patient.medicalHistory}</label>
                  <input
                    className="form-input w-full"
                    placeholder="e.g. Hypertension, none..."
                    value={form.medicalHistory}
                    onChange={(e) => setForm((f) => ({ ...f, medicalHistory: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="form-label">{t.patient.employmentIssues}</label>
                  <input
                    className="form-input w-full"
                    placeholder="e.g. Job stress, unemployed..."
                    value={form.employmentIssues}
                    onChange={(e) => setForm((f) => ({ ...f, employmentIssues: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <label className="form-label">Notes</label>
                <textarea
                  className="form-input resize-none w-full"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                />
              </div>
            </div>

            {formError && (
              <div className="mt-3 text-sm text-red-600 bg-red-500/10 rounded-lg px-3 py-2">
                {formError}
              </div>
            )}

            <div className="flex justify-end gap-2 mt-5">
              <button onClick={() => setShowForm(false)} className="btn-secondary">
                {t.common.cancel}
              </button>
              <button
                onClick={handleCreatePatient}
                disabled={formLoading || !form.firstName || !form.lastName || !form.dateOfBirth}
                className="btn-primary disabled:opacity-50"
              >
                {formLoading ? t.common.loading : t.common.save}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
