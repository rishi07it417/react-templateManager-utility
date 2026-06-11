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
     if (!id) {
    return {
      data: null,
      isLoading: false,
      isError: false,
      error: null,
      refetch: () => Promise.resolve(),
    };
  }
    
    const { data } = await axiosInstance.get<any>(`/getTemplateById/${id}`);
    return  data;
  },

  add: async (payload: CreateTemplatePayload): Promise<Template> => {
    const { data } = await axiosInstance.post<Template>('/addTemplate', payload);
    return data;
  },

  update: async (id: string, payload: UpdateTemplatePayload): Promise<Template> => {
    const { data } = await axiosInstance.put<Template>(`/updateTemplate/${id}`, payload);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/deleteTemplate/${id}`);
  },
};
