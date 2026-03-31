'use client';

import { type HTMLAttributes, forwardRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Button from './Button';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

interface ModalProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: React.ReactNode;
  size?: ModalSize;
  confirmText?: string;
  cancelText?: string;
  showFooter?: boolean;
}

const sizeStyles: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
};

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ isOpen, onClose, onConfirm, title, size = 'md', confirmText = '확인', cancelText = '취소', showFooter = true, children, className = '', ...props }, ref) => {
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
      if (!isOpen) return;
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }, [isOpen, handleKeyDown]);

    if (!isOpen) return null;

    const modal = (
      <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
        <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
          className={`relative z-10 flex w-full flex-col bg-white dark:bg-gray-800 h-[90vh] rounded-t-2xl md:h-auto md:max-h-[85vh] md:rounded-2xl ${sizeStyles[size]} shadow-xl ${className}`}
          {...props}
        >
          {title && (
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-700 md:px-6 md:py-4">
              <h2 id="modal-title" className="text-lg font-semibold">{title}</h2>
              <button onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700" aria-label="닫기">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
          <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6">{children}</div>
          {showFooter && (
            <div className="flex gap-3 border-t border-gray-200 px-4 py-3 dark:border-gray-700 md:justify-end md:px-6 md:py-4">
              <Button variant="outline" onClick={onClose} fullWidth className="md:w-auto">{cancelText}</Button>
              {onConfirm && <Button onClick={onConfirm} fullWidth className="md:w-auto">{confirmText}</Button>}
            </div>
          )}
        </div>
      </div>
    );

    return typeof document !== 'undefined' ? createPortal(modal, document.body) : null;
  }
);

Modal.displayName = 'Modal';
export default Modal;
