import { useMutation, useQueryClient } from '@tanstack/react-query';
import { endpoints, handleAPI } from '@/apis';
import { CreateContactDTO } from '@/types/portfolio';
import { useErrorHandler } from '../use-error-handler';
import { trackGenerateLead, type LeadMethod } from '@/utils/analytics';

const CreateContact = async (newContact: CreateContactDTO) => {
  const response = await handleAPI<{ success: boolean; code: number; data?: { id?: string } }>(
    `${endpoints.cms.contacts.list}`,
    'POST',
    newContact
  );
  if (response?.success !== true || response.code !== 0 || !/^[1-9]\d*$/.test(response.data?.id ?? '')) {
    throw new Error('Could not confirm that the contact was saved.');
  }
  return response;
};

const useCreateContact = (method: LeadMethod) => {
  const queryClient = useQueryClient();
  const { handleError, handleSuccess } = useErrorHandler();

  return useMutation({
    mutationFn: async (newContact: CreateContactDTO) => {
      return CreateContact(newContact);
    },
    onSuccess: (response) => {
      trackGenerateLead(method);
      queryClient.invalidateQueries({ queryKey: ['contact'] });
      handleSuccess(response, 'Contact information submitted successfully.');
    },
    onError: (error) => {
      handleError(error);
    },
  });
};
export { useCreateContact };
