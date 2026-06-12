import { useEffect, useState } from 'react';
import { useAddTemplate } from '../hooks/useTemplates';
import {  stringifyTemplate } from '../utils/templateUtils';
import { ErrorMessage } from './ErrorMessage';
import { Modal } from './Modal';
import type { CreateTemplatePayload } from '../types/template';

interface AddTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddTemplateModal({ isOpen, onClose }: AddTemplateModalProps) {
  const addMutation = useAddTemplate();
  const [templateName, setTemplateName] = useState('');
  const [templateValue, setTemplateValue] = useState('');
  const [file, setFile] = useState<File | null>(null);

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

    const getAddayload = (): CreateTemplatePayload => {
          return {
            templateName: templateName.trim() || 'template-' + new Date().getTime(), // Fallback name if original is missing
            file: file || new Blob([stringifyTemplate(templateValue)]) as File,
            user: 'rpomal', // Replace with actual user if needed
          };
    }

    try {
      await addMutation.mutateAsync(getAddayload());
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
       <input
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            setFile(file || null);
          }}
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
