import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { templateApi } from '../api/templateApi';
import type { CreateTemplatePayload, UpdateTemplatePayload } from '../types/template';

export const TEMPLATES_QUERY_KEY = ['templates'] as const;

export function useTemplates() {
  return useQuery({
    queryKey: TEMPLATES_QUERY_KEY,
    queryFn: templateApi.fetchAll,
  });
}

export function useTemplate(id: string | null) {
 
  return useQuery({
    queryKey: ['template', id] as const,
    queryFn: () => templateApi.fetchOne(id as string),
    enabled: !!id,
  });
}

export function useAddTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateTemplatePayload) => templateApi.add(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEMPLATES_QUERY_KEY });
    },
  });
}

export function useUpdateTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateTemplatePayload }) =>
      templateApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEMPLATES_QUERY_KEY });
    },
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => templateApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEMPLATES_QUERY_KEY });
    },
  });
}
