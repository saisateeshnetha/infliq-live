/**
 * @module views/components/common/ConfirmDialog.tsx
 * Reusable global UI component (ConfirmDialog).
 */
import { ActionButton } from './ActionButton';
import { MotionModal } from './MotionModal';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <MotionModal open={open} onClose={onCancel} className="p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
        onClick={(e) => e.stopPropagation()}
        className="infliq-surface w-full max-w-[400px] p-5 sm:p-6"
      >
        <h3 id="confirm-dialog-title" className="text-[16px] font-bold text-black dark:text-white">
          {title}
        </h3>
        <p
          id="confirm-dialog-desc"
          className="mt-1.5 text-[13px] leading-relaxed text-[#595959] dark:text-slate-300"
        >
          {description}
        </p>
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <ActionButton variant="secondary" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </ActionButton>
          <ActionButton variant="primary" onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </ActionButton>
        </div>
      </div>
    </MotionModal>
  );
}
