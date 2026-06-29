import { api } from '@/shared/api/instance'

export const notificationApi = {
  getAll: () =>
    api.get('/notifications'),

  getUnreadCount: () =>
    api.get('/notifications/unread/count'),

  markRead: () =>
    api.put('/notifications/read'),

  delete: (id: string) =>
    api.delete(`/notifications/${id}`),
}
