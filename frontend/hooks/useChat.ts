import { useQuery } from '@tanstack/react-query';
import ChatServices from '@/services/ChatServices';

const chatServices = new ChatServices();

export function useChats() {
  return useQuery({
    queryKey: ['chats'],
    queryFn: async () => {
      return await chatServices.getChats();
    },
  });
}

export function useChat(id: string) {
  return useQuery({
    queryKey: ['chats', id],
    queryFn: async () => {
      if (!id) throw new Error("No id provided");
      return await chatServices.getChat(id);
    },
    enabled: !!id,
  });
}