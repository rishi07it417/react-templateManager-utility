import { useState } from 'react';
import { useTemplates } from '../hooks/useTemplates';
import type { Template } from '../types/template';
import { formatDate } from '../utils/templateUtils';
import { AddTemplateModal } from './AddTemplateModal';
import { DeleteTemplateModal } from './DeleteTemplateModal';
import { ErrorMessage } from './ErrorMessage';
import { Loader } from './Loader';
import { UpdateTemplateModal } from './UpdateTemplateModal';
import { ViewTemplateModal } from './ViewTemplateModal';

type ModalType = 'view' | 'update' | 'delete' | 'add' | null;

export function TemplateDashboard() {
  const { data: templates, isLoading, isError, error, refetch, isFetching } = useTemplates();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const openModal = (type: ModalType, template?: Template) => {
    setActiveModal(type);
    setSelectedTemplate(template ?? null);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedTemplate(null);
  };

  const showLoader = isLoading && !templates;
  const showError = isError && !templates;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Template Manager</h1>
        <button type="button" className="btn btn-primary" onClick={() => openModal('add')}>
          Add
        </button>
      </header>

      {showLoader && <Loader />}

      {showError && (
        <ErrorMessage
          message={error instanceof Error ? error.message : 'Failed to load templates.'}
          onRetry={() => refetch()}
        />
      )}

      {!showLoader && !showError && (
        <>
          {isFetching && <div className="fetching-indicator">Refreshing...</div>}
          <div className="table-container">
            <table className="template-table">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Template Name</th>
                  <th>Created By</th>
                  <th>Created Date</th>
                  <th>Updated By</th>
                  <th>Updated Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {templates && templates.length > 0 ? (
                  templates.map((template) => (
                    <tr key={template.templateStoreId}>
                      <td>{template.templateStoreId}</td>
                      <td>{template.templateName}</td>
                      <td>{template.createdBy}</td>
                      <td>{formatDate(template.createdDate)}</td>
                      <td>{template.updatedBy}</td>
                      <td>{template.updatedDate != null ? formatDate(template.updatedDate) : ''}</td>
                      <td className="action-cell">
                        <button
                          type="button"
                          className="btn btn-sm btn-view"
                          onClick={() => openModal('view', template)}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-update"
                          onClick={() => openModal('update', template)}
                        >
                          Update
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-delete"
                          onClick={() => openModal('delete', template)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="empty-message">
                      No templates found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      <ViewTemplateModal
        templateId={selectedTemplate?.templateStoreId ?? null}
        isOpen={activeModal === 'view'}
        onClose={closeModal}
      />
      <UpdateTemplateModal
        templateId={selectedTemplate?.templateStoreId ?? null}
        isOpen={activeModal === 'update'}
        onClose={closeModal}
      />
      <DeleteTemplateModal
        template={selectedTemplate}
        isOpen={activeModal === 'delete'}
        onClose={closeModal}
      />
      <AddTemplateModal isOpen={activeModal === 'add'} onClose={closeModal} />
    </div>
  );
}
