import React, { useEffect, useRef } from 'react';
import '../../styles/modal.css';

const Modal = ({
  isOpen,
  onClose,
  title = '',
  children,
  size = 'md',        // 'sm' | 'md' | 'lg' | 'xl' | 'full'
  showClose = true,
  closeOnBackdrop = true,
  closeOnEsc = true,
  footer = null,      // pass JSX for footer buttons
  className = '',
}) => {
  const modalRef = useRef(null);

  // Close on ESC key
  useEffect(() => {
    if (!closeOnEsc) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus trap — focus modal when opened
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div
        ref={modalRef}
        className={[
          'modal',
          `modal--${size}`,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        tabIndex={-1}
      >
        {/* Header */}
        {(title || showClose) && (
          <div className="modal__header">
            {title && (
              <h2 className="modal__title" id="modal-title">
                {title}
              </h2>
            )}
            {showClose && (
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label="Close modal"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="modal__body">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="modal__footer">{footer}</div>
        )}
      </div>
    </div>
  );
};

export default Modal;