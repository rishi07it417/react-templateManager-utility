import { useEffect } from 'react';
import { useTemplate } from '../hooks/useTemplates';
import { stringifyTemplate } from '../utils/templateUtils';
import { ErrorMessage } from './ErrorMessage';
import { Loader } from './Loader';
import { Modal } from './Modal';

interface ViewTemplateModalProps {
  templateId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ViewTemplateModal({ templateId, isOpen, onClose }: ViewTemplateModalProps) {
 
    const { data, isLoading, isError, error, refetch } = useTemplate(templateId);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    if (templateId) {
      refetch();
    }
  }, [isOpen, templateId, refetch]);

  const footer = (
    <button type="button" className="btn btn-secondary" onClick={onClose}>
      Close
    </button>
  );

  return (
    <Modal title="View Template" isOpen={isOpen} onClose={onClose} footer={footer}>
      {isLoading && <Loader />}
      {isError && (
        <ErrorMessage
          message={error instanceof Error ? error.message : 'Failed to load template.'}
          onRetry={() => refetch()}
        />
      )}
      {!isLoading && !isError && data && (
        <textarea
          className="template-textarea"
          value={stringifyTemplate(data)}
          readOnly
          rows={12}
        />
      )}
    </Modal>
  );
}
