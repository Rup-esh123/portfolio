import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Check, X, Save, AlertCircle } from 'lucide-react';
import { fetchSkills, saveSkill, deleteSkill } from '../../services/portfolioService';
import { useConfirm } from '../../context/ConfirmContext';
import { CMSSkill } from '../../types/cms';

export const AdminSkills: React.FC = () => {
  const { confirm } = useConfirm();
  const [skills, setSkills] = useState<CMSSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSkill, setEditingSkill] = useState<Partial<CMSSkill> | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const loadSkills = async () => {
    setLoading(true);
    try {
      const data = await fetchSkills();
      setSkills(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleCreateNew = () => {
    setEditingSkill({
      name: '',
      category: 'Technical',
      color: '#22D3B8',
      icon: 'Code',
      display_order: skills.length + 1,
    });
  };

  const handleEdit = (skill: CMSSkill) => {
    setEditingSkill({ ...skill });
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const ok = await confirm({
      title: 'Do you want to delete?',
      message: 'Are you sure you want to delete this skill? This action cannot be undone.',
      confirmText: 'OK',
      cancelText: 'Cancel',
    });
    if (!ok) return;

    try {
      const res = await deleteSkill(id);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to delete.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Skill deleted successfully.' });
        setSkills((prev) => prev.filter((s) => s.id !== id));
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill?.name) {
      setStatusMessage({ type: 'error', text: 'Skill name is required.' });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      const res = await saveSkill(editingSkill);
      if (res.error) {
        setStatusMessage({ type: 'error', text: res.error.message || 'Failed to save skill.' });
      } else {
        setStatusMessage({ type: 'success', text: 'Skill saved successfully!' });
        setEditingSkill(null);
        loadSkills();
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
          <h1 className="text-2xl font-bold tracking-tight text-white">Skills Management</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage tech stack items displayed in the interactive grid.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#22D3B8] text-black font-semibold text-xs hover:bg-[#22D3B8]/90 transition-all shadow-sm"
        >
          <Plus size={16} />
          <span>Add Skill</span>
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

      {/* Grid of Skills */}
      <div className="bg-[#141618] border border-[#26292D] rounded-2xl p-6">
        {loading ? (
          <div className="text-center text-xs text-slate-500 font-mono py-8">Loading skills...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {skills.map((s) => (
              <div
                key={s.id || s.name}
                className="p-3 rounded-xl border border-[#26292D] bg-[#0E1012] flex flex-col justify-between group hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: s.color || '#22D3B8' }} />
                  <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(s)}
                      className="p-1 text-slate-400 hover:text-white rounded"
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      onClick={() => handleDelete(s.id)}
                      className="p-1 text-rose-400 hover:text-rose-300 rounded"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-xs text-white truncate">{s.name}</div>
                  <div className="text-[10px] text-slate-500 font-mono">{s.category || 'Skill'}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingSkill && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#141618] border border-[#26292D] rounded-2xl p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#26292D] mb-4">
              <h2 className="text-base font-bold text-white">
                {editingSkill.id ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <button onClick={() => setEditingSkill(null)} className="p-1 text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-mono text-slate-400 mb-1">SKILL NAME *</label>
                <input
                  type="text"
                  required
                  value={editingSkill.name || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  placeholder="e.g. TypeScript"
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-slate-400 mb-1">CATEGORY</label>
                  <input
                    type="text"
                    value={editingSkill.category || ''}
                    onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value })}
                    placeholder="e.g. Frontend"
                    className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-slate-400 mb-1">ACCENT COLOR</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={editingSkill.color || '#22D3B8'}
                      onChange={(e) => setEditingSkill({ ...editingSkill, color: e.target.value })}
                      className="w-8 h-8 rounded bg-transparent border-0 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={editingSkill.color || '#22D3B8'}
                      onChange={(e) => setEditingSkill({ ...editingSkill, color: e.target.value })}
                      className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-2 py-1 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-mono text-slate-400 mb-1">DISPLAY ORDER</label>
                <input
                  type="number"
                  value={editingSkill.display_order ?? 1}
                  onChange={(e) => setEditingSkill({ ...editingSkill, display_order: parseInt(e.target.value) || 1 })}
                  className="w-full bg-[#0B0C0E] border border-[#26292D] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#22D3B8]"
                />
              </div>

              <div className="pt-4 border-t border-[#26292D] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSkill(null)}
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
                  <span>{saving ? 'Saving...' : 'Save Skill'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
