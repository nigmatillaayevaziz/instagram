import { api } from '@/shared/api/instance'

export const reelsApi = {
  // Get all reels (feed)
  getReels: (page = 1, limit = 10) =>
    api.get(`/reels?page=${page}&limit=${limit}`),

  // Get trending reels
  getTrending: (page = 1, limit = 10) =>
    api.get(`/reels/trending?page=${page}&limit=${limit}`),

  // Get single reel
  getById: (reelId: string) =>
    api.get(`/reels/${reelId}`),

  // Create reel (upload video)
  create: (data: { video: File; caption: string; thumbnail?: File }) => {
    const formData = new FormData()
    formData.append('video', data.video)
    formData.append('caption', data.caption)
    if (data.thumbnail) formData.append('thumbnail', data.thumbnail)
    return api.post('/reels', formData)
  },

  // Like/Unlike reel
  like: (reelId: string) =>
    api.post(`/reels/${reelId}/like`),

  // Get reel comments
  getComments: (reelId: string) =>
    api.get(`/reels/${reelId}/comments`),

  // Add comment
  addComment: (reelId: string, text: string) =>
    api.post(`/reels/${reelId}/comments`, { text }),

  // Delete comment
  deleteComment: (commentId: string) =>
    api.delete(`/comments/${commentId}`),

  // Like comment
  likeComment: (commentId: string) =>
    api.post(`/comments/${commentId}/like`),

  // Delete reel
  delete: (reelId: string) =>
    api.delete(`/reels/${reelId}`),

  // Share reel
  share: (reelId: string) =>
    api.post(`/reels/${reelId}/share`),

  // Save/Bookmark reel
  save: (reelId: string) =>
    api.post(`/reels/${reelId}/save`),

  // Search reels
  search: (query: string, page = 1, limit = 12) =>
    api.get(`/reels/search?q=${query}&page=${page}&limit=${limit}`),
}