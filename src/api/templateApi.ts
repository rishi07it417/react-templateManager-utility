import { axiosInstance } from './axiosInstance';
import type {
  CreateTemplatePayload,
  Template,
  UpdateTemplatePayload,
} from '../types/template';

export const templateApi = {
  fetchAll: async (): Promise<Template[]> => {
    const { data } = await axiosInstance.get<Template[]>('/getAll');
    return data;
  },

  fetchOne: async (id: string): Promise<any> => {
        
    const { data } = await axiosInstance.get<any>(`/getTemplateById/${id}`);
    return  data;
  },

  add: async (payload: CreateTemplatePayload): Promise<Template> => {
    // For file uploads, we need to use FormData and set the appropriate headers
    const formData = new FormData();
    formData.append('file', payload.file);
    formData.append('templateName', payload.templateName);
    formData.append('user', payload.user);

    //Api Call with form data
    const { data } = await axiosInstance.post<Template>('/addTemplate', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  update: async (id: string, payload: UpdateTemplatePayload): Promise<Template> => {
    // For file uploads, we need to use FormData and set the appropriate headers
    const formData = new FormData();
    formData.append('file', payload.file);
    formData.append('templateName', payload.templateName);
    formData.append('user', payload.user);

    //Api Call with form data
    const { data } = await axiosInstance.post<Template>(`/updateTemplate/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/deleteTemplate/${id}`);
  },
};
