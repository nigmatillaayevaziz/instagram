import { api } from '@/shared/api/instance'

export const storyApi = {
  getByUser: (userId: string) =>
    api.get(`/stories/user/${userId}`),

  create: (file: File, caption: string = '') => {
    const formData = new FormData()
    formData.append('media', file)
    formData.append('caption', caption)
    return api.post('/stories', formData)
  },

  delete: (storyId: string) =>
    api.delete(`/stories/${storyId}`),
}