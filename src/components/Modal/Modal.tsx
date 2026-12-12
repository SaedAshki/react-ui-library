import React, { forwardRef, useEffect, useRef, Fragment } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { Button } from '../Button/Button';

export interface ModalProps {
  /** Whether the modal is open */
  open: boolean;
  /** Callback when modal should close */
  onClose: () => void;
  /** Modal title */
  title?: string;
  /** Modal description */
  description?: string;
  /** Modal size */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Show close button */
  showCloseButton?: boolean;
  /** Close on overlay click */
  closeOnOverlayClick?: boolean;
  /** Close on Escape key */
  closeOnEscape?: boolean;
  /** Disable body scroll when open */
  trapFocus?: boolean;
  /** Custom className */
  className?: string;
  /** Children content */
  children: React.ReactNode;
  /** Footer actions */
  footer?: React.ReactNode;
  /** Hide footer */
  hideFooter?: boolean;
}

const sizeStyles = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-4xl',
};

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onClose,
      title,
      description,
      size = 'md',
      showCloseButton = true,
      closeOnOverlayClick = true,
      closeOnEscape = true,
      trapFocus = true,
      className,
      children,
      footer,
      hideFooter = false,
    },
    ref
  ) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);
    const titleId = `modal-title-${React.useId()}`;
    const descriptionId = `modal-description-${React.useId()}`;

    // Handle focus trap
    useEffect(() => {
      if (!open) return;

      previousActiveElement.current = document.activeElement as HTMLElement;

      // Focus the modal or first focusable element
      setTimeout(() => {
        modalRef.current?.focus();
      }, 0);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (!closeOnEscape || e.key !== 'Escape') return;
        onClose();
      };

      const handleFocusTrap = (e: KeyboardEvent) => {
        if (!trapFocus || e.key !== 'Tab') return;

        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('keydown', handleFocusTrap);
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keydown', handleFocusTrap);
        document.body.style.overflow = '';
        previousActiveElement.current?.focus();
      };
    }, [open, onClose, closeOnEscape, trapFocus]);

    if (!open) return null;

    const modalContent = (
      <div
        className="fixed inset-0 z-50 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
      >
        {/* Overlay */}
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
          onClick={closeOnOverlayClick ? onClose : undefined}
          aria-hidden="true"
        />

        {/* Modal Container */}
        <div className="flex min-h-full items-center justify-center p-4">
          <div
            ref={modalRef}
            tabIndex={-1}
            className={cn(
              'relative w-full bg-white rounded-2xl shadow-elevated animate-scale-in',
              sizeStyles[size],
              className
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            {(title || showCloseButton) && (
              <div className="flex items-start justify-between p-6 border-b border-secondary-200">
                <div>
                  {title && (
                    <h2 id={titleId} className="text-lg font-semibold text-secondary-900">
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p id={descriptionId} className="mt-1 text-sm text-secondary-500">
                      {description}
                    </p>
                  )}
                </div>
                {showCloseButton && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-1 text-secondary-400 hover:text-secondary-600 rounded-lg hover:bg-secondary-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    aria-label="Close modal"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              {children}
            </div>

            {/* Footer */}
            {!hideFooter && footer && (
              <div className="flex items-center justify-end gap-3 p-6 border-t border-secondary-200 bg-secondary-50 rounded-b-2xl">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>
    );

    // Render in portal to body
    return createPortal(modalContent, document.body);
  }
);

Modal.displayName = 'Modal';

/** Confirmation dialog */
export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary' | 'warning';
  loading?: boolean;
}

export const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary',
  loading = false,
}: ConfirmDialogProps) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            {cancelText}
          </Button>
          <Button variant={variant} onClick={handleConfirm} loading={loading}>
            {confirmText}
          </Button>
        </>
      }
    >
      <p className="text-secondary-600">{message}</p>
    </Modal>
  );
};

ConfirmDialog.displayName = 'ConfirmDialog';

/** Alert dialog for simple messages */
export interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  confirmText?: string;
}

export const AlertDialog = ({
  open,
  onClose,
  title,
  message,
  confirmText = 'OK',
}: AlertDialogProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <Button onClick={onClose} className="w-full sm:w-auto">
          {confirmText}
        </Button>
      }
    >
      <p className="text-secondary-600">{message}</p>
    </Modal>
  );
};

AlertDialog.displayName = 'AlertDialog';

/** Modal hook for easier usage */
export function useModal() {
  const [modals, setModals] = React.useState<Record<string, { open: boolean; resolve?: (value: any) => void }>>({});

  const openModal = React.useCallback((id: string) => {
    return new Promise((resolve) => {
      setModals(prev => ({
        ...prev,
        [id]: { open: true, resolve },
      }));
    });
  }, []);

  const closeModal = React.useCallback((id: string, value?: any) => {
    const modal = modals[id];
    if (modal?.resolve) {
      modal.resolve(value);
    }
    setModals(prev => ({
      ...prev,
      [id]: { ...prev[id], open: false },
    }));
  }, [modals]);

  const isOpen = React.useCallback((id: string) => modals[id]?.open ?? false, [modals]);

  return { modals, openModal, closeModal, isOpen };
}

/** Simple state-based modal wrapper */
export interface SimpleModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: ModalProps['size'];
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const SimpleModal = ({ open, onClose, title, description, size = 'md', children, footer }: SimpleModalProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      size={size}
      footer={footer}
    >
      {children}
    </Modal>
  );
};

SimpleModal.displayName = 'SimpleModal';