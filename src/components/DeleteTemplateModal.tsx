import { useDeleteTemplate } from '../hooks/useTemplates';
import type { Template } from '../types/template';
import { ErrorMessage } from './ErrorMessage';
import { Modal } from './Modal';

interface DeleteTemplateModalProps {
  template: Template | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DeleteTemplateModal({ template, isOpen, onClose }: DeleteTemplateModalProps) {
  const deleteMutation = useDeleteTemplate();

  const handleOk = async () => {
    if (!template) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(template.templateStoreId);
      onClose();
    } catch {
      // Error displayed via mutation state
    }
  };

  const footer = (
    <>
      <button type="button" className="btn btn-secondary" onClick={onClose}>
        Cancel
      </button>
      <button
        type="button"
        className="btn btn-danger"
        onClick={handleOk}
        disabled={deleteMutation.isPending}
      >
        {deleteMutation.isPending ? 'Deleting...' : 'Ok'}
      </button>
    </>
  );

  return (
    <Modal title="Delete Template" isOpen={isOpen} onClose={onClose} footer={footer}>
      {template && (
        <p className="delete-message">
          Template with <strong>{template.templateStoreId}</strong> and{' '}
          <strong>{template.templateName}</strong> is going to be removed
        </p>
      )}
      {deleteMutation.isError && (
        <ErrorMessage
          message={
            deleteMutation.error instanceof Error
              ? deleteMutation.error.message
              : 'Failed to delete template.'
          }
        />
      )}
    </Modal>
  );
}
