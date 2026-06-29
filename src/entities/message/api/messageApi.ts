import { api } from '@/shared/api/instance'

export const messageApi = {
  getConversations: () =>
    api.get('/messages/conversations'),

  openConversation: async (userId: string) => {
    try {
      return await api.post('/messages/conversations', { participantId: userId })
    } catch {
      return api.post('/messages/conversations', { userId })
    }
  },

  getUnreadCount: () =>
    api.get('/messages/unread/count'),

  getMessages: (conversationId: string) =>
    api.get(`/messages/${conversationId}`),

  sendMessage: (conversationId: string, text: string) =>
    api.post(`/messages/${conversationId}`, { text }),
}
