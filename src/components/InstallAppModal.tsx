import React from 'react';
import { X, Smartphone, Share, MoreVertical, PlusSquare, Download } from 'lucide-react';
import type { PlatformType } from '../hooks/usePWAInstall';

interface InstallAppModalProps {
  isOpen: boolean;
  platform: PlatformType;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({ isOpen, platform, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-brand-surface rounded-3xl shadow-2xl border border-brand-border overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-brand-banner p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/icons/icon-192x192.png"
              alt="Kavitha Industry App Icon"
              className="w-10 h-10 rounded-xl border border-white/20"
            />
            <div>
              <h3 className="font-extrabold text-base leading-tight">Install Kavitha Industry</h3>
              <p className="text-xs text-white/80">Add to your Home Screen or Desktop</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
            aria-label="Close install instructions"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Instructions Body */}
        <div className="p-5 sm:p-6 space-y-5 text-brand-text">
          {platform === 'ios' ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-brand-primary">
                <Smartphone className="w-4 h-4" />
                <span>iPhone / iPad (Safari)</span>
              </div>
              <ol className="space-y-2.5 text-xs sm:text-sm text-brand-text-muted list-decimal list-inside">
                <li>Open this website in <strong>Safari</strong>.</li>
                <li className="flex items-center gap-1.5">
                  <span>Tap the <strong>Share</strong> button</span>
                  <Share className="w-4 h-4 text-brand-primary inline" />
                  <span>at the bottom bar.</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span>Scroll and select <strong>Add to Home Screen</strong></span>
                  <PlusSquare className="w-4 h-4 text-brand-primary inline" />
                </li>
                <li>Tap <strong>Add</strong> in the top-right corner.</li>
              </ol>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Android Chrome */}
              <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-primary">
                  <Smartphone className="w-4 h-4" />
                  <span>Android Chrome</span>
                </div>
                <ol className="space-y-1.5 text-xs text-brand-text-muted list-decimal list-inside">
                  <li>Open the website in Chrome.</li>
                  <li className="inline-flex items-center gap-1">
                    <span>Click the browser menu</span>
                    <MoreVertical className="w-3.5 h-3.5 text-brand-primary inline" />
                  </li>
                  <li>Select <strong>&ldquo;Install app&rdquo;</strong> or <strong>&ldquo;Add to Home screen&rdquo;</strong>.</li>
                  <li>Confirm installation.</li>
                </ol>
              </div>

              {/* iPhone Safari */}
              <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-primary">
                  <Share className="w-4 h-4" />
                  <span>iPhone Safari</span>
                </div>
                <ol className="space-y-1.5 text-xs text-brand-text-muted list-decimal list-inside">
                  <li>Open the website in <strong>Safari</strong>.</li>
                  <li>Tap the <strong>Share</strong> button.</li>
                  <li>Select <strong>&ldquo;Add to Home Screen&rdquo;</strong>.</li>
                  <li>Tap <strong>Add</strong>.</li>
                </ol>
              </div>

              {/* Desktop */}
              <div className="text-xs text-brand-text-muted flex items-center gap-2 pt-1">
                <Download className="w-4 h-4 text-brand-secondary shrink-0" />
                <span>On Desktop Chrome/Edge, click the <strong>Install icon</strong> in the address bar.</span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-brand-primary-solid text-white font-bold text-sm hover:bg-brand-primary-dark transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
