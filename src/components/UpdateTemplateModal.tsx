import { useEffect, useState } from 'react';
import { useTemplate, useUpdateTemplate } from '../hooks/useTemplates';
import { stringifyTemplate } from '../utils/templateUtils';
import { ErrorMessage } from './ErrorMessage';
import { Loader } from './Loader';
import { Modal } from './Modal';
import type { UpdateTemplatePayload } from '../types/template';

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

  const getUpdatePayload = (): UpdateTemplatePayload => {
      return {
        templateName: data?.templateName || 'template-' + new Date().getTime(), // Fallback name if original is missin
        file: new Blob([stringifyTemplate(templateValue)]) as File,
        user: 'rpomal', // Replace with actual user if needed
      };
    }

    try {
      await updateMutation.mutateAsync({
        id: templateId,
        payload: getUpdatePayload(),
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
