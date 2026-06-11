import { useEffect, useState } from 'react';
import { useAddTemplate } from '../hooks/useTemplates';
import { parseTemplateInput } from '../utils/templateUtils';
import { ErrorMessage } from './ErrorMessage';
import { Modal } from './Modal';

interface AddTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddTemplateModal({ isOpen, onClose }: AddTemplateModalProps) {
  const addMutation = useAddTemplate();
  const [templateName, setTemplateName] = useState('');
  const [templateValue, setTemplateValue] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setTemplateName('');
      setTemplateValue('');
    }
  }, [isOpen]);

  const handleOk = async () => {
    if (!templateName.trim()) {
      return;
    }

    try {
      await addMutation.mutateAsync({
        templateName: templateName.trim(),
        template: parseTemplateInput(templateValue),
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
        disabled={!templateName.trim() || addMutation.isPending}
      >
        {addMutation.isPending ? 'Adding...' : 'Ok'}
      </button>
    </>
  );

  return (
    <Modal title="Add Template" isOpen={isOpen} onClose={onClose} footer={footer}>
      <div className="form-field">
        <label htmlFor="add-template-name">Template Name</label>
        <input
          id="add-template-name"
          type="text"
          className="form-input"
          value={templateName}
          onChange={(event) => setTemplateName(event.target.value)}
          placeholder="Enter template name"
        />
      </div>
      <div className="form-field">
        <label htmlFor="add-template-content">Template</label>
        <textarea
          id="add-template-content"
          className="template-textarea"
          value={templateValue}
          onChange={(event) => setTemplateValue(event.target.value)}
          rows={12}
          placeholder="Enter template content (JSON or text)"
        />
      </div>
      {addMutation.isError && (
        <ErrorMessage
          message={
            addMutation.error instanceof Error
              ? addMutation.error.message
              : 'Failed to add template.'
          }
        />
      )}
    </Modal>
  );
}
