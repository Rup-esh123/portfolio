import React, { useEffect, useState } from 'react';
import { GraduationCap, Plus, Edit2, Trash2, Check, X, Save, AlertCircle } from 'lucide-react';
import { fetchEducation, saveEducation, deleteEducation } from '../../services/portfolioService';
import { useConfirm } from '../../context/ConfirmContext';
import { CMSEducation } from '../../types/cms';

export const AdminEducation: React.FC = () => {
  const { confirm } = useConfirm();
  const [education, setEducation] = useState<CMSEducation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Partial<CMSEducation> | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchEducation();
      setEducation(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateNew = () => {
    setEditingItem({
      institution: '',
      degree: '',
      period: '2021 - 2025',
      details: '',
      display_order: education.length + 1,
    });
  };

  const handleEdit = (item: CMSEducation) => {
    setEditingItem({ ...item });
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const ok = await confirm({
      title: 'Do you want to delete?',
      message: 'Are you sure you want to delete this education entry? This action cannot be undone.',
      confirmText: 'OK',
      cancelText: 'Cancel',
    });
    if (!ok) return;

    try {
      const res = await deleteEducation(id);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to delete.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Education record deleted.' });
        setEducation((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.institution || !editingItem?.degree) {
      setStatusMessage({ type: 'error', text: 'Institution and degree are required.' });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      const res = await saveEducation(editingItem);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to save.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Education saved successfully!' });
        setEditingItem(null);
        loadData();
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#26292D]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Education Management</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Degrees, academic background, and relevant coursework.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold text-xs hover:bg-[#22D3B8]/90 transition-all shadow-sm"
        >
          <Plus size={16} />
          <span>Add Education</span>
        </button>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-xl border text-xs flex items-center justify-between ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="p-1 hover:text-white">
            <X size={14} />
          </button>
        </div>
      )}

      {/* List */}
      <div className="bg-[#141618] border border-[#26292D] rounded-2xl overflow-hidden">
        <div className="divide-y divide-[#26292D]">
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-500 font-mono">Loading education records...</div>
          ) : education.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">No education records yet.</div>
          ) : (
            education.map((item) => (
              <div
                key={item.id || item.institution}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <GraduationCap size={18} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-white truncate">{item.degree}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <span className="text-[#22D3B8] font-medium">{item.institution}</span>
                      <span>•</span>
                      <span className="font-mono text-[11px]">{item.period}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(item)}
                    className="p-1.5 text-slate-400 hover:text-white rounded"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 text-rose-400 hover:text-rose-300 rounded"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#141618] border border-[#26292D] rounded-2xl p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#26292D] mb-4">
              <h2 className="text-base font-bold text-white">
                {editingItem.id ? 'Edit Education' : 'Add Education'}
              </h2>
              <button onClick={() => setEditingItem(null)} className="p-1 text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-mono text-slate-400 mb-1">INSTITUTION / UNIVERSITY *</label>
                <input
                  type="text"
                  required
                  value={editingItem.institution || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, institution: e.target.value })}
                  placeholder="e.g. MAKAUT"
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                />
              </div>

              <div>
                <label className="block font-mono text-slate-400 mb-1">DEGREE / COURSE *</label>
                <input
                  type="text"
                  required
                  value={editingItem.degree || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, degree: e.target.value })}
                  placeholder="e.g. B.Tech in Computer Science & Engineering"
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-slate-400 mb-1">PERIOD / DATES</label>
                  <input
                    type="text"
                    value={editingItem.period || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, period: e.target.value })}
                    placeholder="e.g. 2021 - 2025"
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-slate-400 mb-1">DISPLAY ORDER</label>
                  <input
                    type="number"
                    value={editingItem.display_order ?? 1}
                    onChange={(e) => setEditingItem({ ...editingItem, display_order: parseInt(e.target.value) || 1 })}
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-slate-400 mb-1">DETAILS / FOCUS</label>
                <textarea
                  rows={3}
                  value={editingItem.details || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, details: e.target.value })}
                  placeholder="Specialization, focus areas, honors..."
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl p-3 text-white focus:outline-none focus:border-[#22D3B8]"
                />
              </div>

              <div className="pt-4 border-t border-[#26292D] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl border border-[#26292D] text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#22D3B8] text-black font-semibold hover:bg-[#22D3B8]/90"
                >
                  <Save size={14} />
                  <span>{saving ? 'Saving...' : 'Save Education'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

