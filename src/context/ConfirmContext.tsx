import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';

export interface ConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  isDanger?: boolean;
}

interface ConfirmContextType {
  confirm: (options?: string | ConfirmOptions) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextType | undefined>(undefined);

export const ConfirmProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmText: string;
    cancelText: string;
    isDanger: boolean;
    resolver: ((val: boolean) => void) | null;
  }>({
    isOpen: false,
    title: 'Do you want to delete?',
    message: 'This action cannot be undone.',
    confirmText: 'OK',
    cancelText: 'Cancel',
    isDanger: true,
    resolver: null,
  });

  const confirm = useCallback((options?: string | ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      let title = 'Do you want to delete?';
      let message = 'This action cannot be undone.';
      let confirmText = 'OK';
      let cancelText = 'Cancel';
      let isDanger = true;

      if (typeof options === 'string') {
        message = options;
      } else if (options) {
        if (options.title) title = options.title;
        if (options.message) message = options.message;
        if (options.confirmText) confirmText = options.confirmText;
        if (options.cancelText) cancelText = options.cancelText;
        if (options.isDanger !== undefined) isDanger = options.isDanger;
      }

      document.body.classList.add('has-modal-open');

      setState({
        isOpen: true,
        title,
        message,
        confirmText,
        cancelText,
        isDanger,
        resolver: resolve,
      });
    });
  }, []);

  const handleClose = useCallback((result: boolean) => {
    document.body.classList.remove('has-modal-open');
    if (state.resolver) {
      state.resolver(result);
    }
    setState((prev) => ({ ...prev, isOpen: false, resolver: null }));
  }, [state.resolver]);

  // Dismiss on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.isOpen) {
        handleClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.isOpen, handleClose]);

  // Clean up body class if unmounted while open
  useEffect(() => {
    return () => {
      document.body.classList.remove('has-modal-open');
    };
  }, []);

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}

      {/* In-Page Custom Dark Theme Confirmation Modal */}
      {state.isOpen && (
        <div
          className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm transition-all confirm-popup"
          style={{ cursor: 'default' }}
          data-lenis-prevent
          onClick={() => handleClose(false)}
        >
          <div
            className="w-full max-w-sm bg-[#141618] border border-[#26292D] rounded-2xl p-6 shadow-2xl shadow-black/80 space-y-5 animate-in zoom-in-95 duration-150 confirm-popup"
            style={{ cursor: 'default' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start gap-3.5 select-none" style={{ cursor: 'default' }}>
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  state.isDanger
                    ? 'bg-rose-500/10 border border-rose-500/25 text-rose-400'
                    : 'bg-[#22D3B8]/10 border border-[#22D3B8]/25 text-[#22D3B8]'
                }`}
              >
                {state.isDanger ? <Trash2 size={18} /> : <AlertTriangle size={18} />}
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {state.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {state.message}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#26292D]">
              <button
                type="button"
                onClick={() => handleClose(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-[#1A1D20] hover:bg-[#22262B] border border-[#26292D] transition-colors"
                style={{ cursor: 'pointer' }}
              >
                {state.cancelText}
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => handleClose(true)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm ${
                  state.isDanger
                    ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20'
                    : 'bg-[#22D3B8] hover:bg-[#22D3B8]/90 text-black font-bold shadow-[#22D3B8]/20'
                }`}
                style={{ cursor: 'pointer' }}
              >
                {state.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
};

export const useConfirm = (): ConfirmContextType => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error('useConfirm must be used within a ConfirmProvider');
  }
  return context;
};
