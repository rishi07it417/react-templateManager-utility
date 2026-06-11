import { useEffect, useState } from 'react';
import { useTemplate, useUpdateTemplate } from '../hooks/useTemplates';
import { parseTemplateInput, stringifyTemplate } from '../utils/templateUtils';
import { ErrorMessage } from './ErrorMessage';
import { Loader } from './Loader';
import { Modal } from './Modal';

interface UpdateTemplateModalProps {
  templateId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function UpdateTemplateModal({ templateId, isOpen, onClose }: UpdateTemplateModalProps) {
  const { data, isLoading, isError, error, refetch } = useTemplate(templateId);
  const updateMutation = useUpdateTemplate();
  const [templateValue, setTemplateValue] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setTemplateValue('');
      return;
    }
    if (templateId) {
      refetch();
    }
  }, [isOpen, templateId, refetch]);

  useEffect(() => {
    if (data) {
      setTemplateValue(stringifyTemplate(data));
    }
  }, [data]);

  const handleOk = async () => {
    if (!templateId) {
      return;
    }

    try {
      await updateMutation.mutateAsync({
        id: templateId,
        payload: { template: parseTemplateInput(templateValue) },
      });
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
        className="btn btn-primary"
        onClick={handleOk}
        disabled={isLoading || updateMutation.isPending}
      >
        {updateMutation.isPending ? 'Updating...' : 'Ok'}
      </button>
    </>
  );

  return (
    <Modal title="Update Template" isOpen={isOpen} onClose={onClose} footer={footer}>
      {isLoading && <Loader />}
      {isError && (
        <ErrorMessage
          message={error instanceof Error ? error.message : 'Failed to load template.'}
          onRetry={() => refetch()}
        />
      )}
      {!isLoading && !isError && (
        <>
          <textarea
            className="template-textarea"
            value={templateValue}
            onChange={(event) => setTemplateValue(event.target.value)}
            rows={12}
          />
          {updateMutation.isError && (
            <ErrorMessage
              message={
                updateMutation.error instanceof Error
                  ? updateMutation.error.message
                  : 'Failed to update template.'
              }
            />
          )}
        </>
      )}
    </Modal>
  );
}
