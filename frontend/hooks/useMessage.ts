import { useQuery } from '@tanstack/react-query';
import MessageServices from '@/services/MessageServices';

const messageServices = new MessageServices();

export function useMessage(id: any) {
  return useQuery({
    queryKey: ['messages', id],
    queryFn: async () => {
      if (!id) throw new Error("No id provided");
      return await messageServices.getMessage(id);
    },
    enabled: !!id,
  });
}