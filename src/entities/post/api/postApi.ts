// // entities/post/api/postApi.ts
// import { api } from '@/shared/api/instance'

// export const postApi = {
//   // Create new post
//   create: (data: {
//     media: File
//     caption: string
//     location?: string
//   }) => {
//     const formData = new FormData()
//     formData.append('media', data.media)
//     formData.append('caption', data.caption)
//     if (data.location) formData.append('location', data.location)

//     return api.post('/api/posts', formData)
//   },

//   // Get explore posts (feed)
//   getExplore: (page: number = 1, limit: number = 12) =>
//     api.get(`/api/posts/explore?page=${page}&limit=${limit}`),

//   // Get user's posts
//   getUserPosts: (userId: string) =>
//     api.get(`/api/posts/user/${userId}`),

//   // Get single post
//   getById: (postId: string) =>
//     api.get(`/api/posts/${postId}`),

//   // Like/Unlike post
//   like: (postId: string) =>
//     api.post(`/api/posts/${postId}/like`),

//   // Delete post
//   delete: (postId: string) =>
//     api.delete(`/api/posts/${postId}`),

//   // Get post comments (keyingi)
//   getComments: (postId: string) =>
//     api.get(`/api/posts/${postId}/comments`),

//   // Add comment (keyingi)
//   addComment: (postId: string, text: string) =>
//     api.post(`/api/posts/${postId}/comments`, { text }),

//   // Delete comment (keyingi)
//   deleteComment: (commentId: string) =>
//     api.delete(`/api/comments/${commentId}`),

//   // Like comment (keyingi)
//   likeComment: (commentId: string) =>
//     api.post(`/api/comments/${commentId}/like`),
// }










// import { api } from '@/shared/api/instance'

// export const postApi = {
//   create: (data: { media: File; caption: string; location?: string }) => {
//     const formData = new FormData()
//     formData.append('media', data.media)
//     formData.append('caption', data.caption)
//     if (data.location) formData.append('location', data.location)
//     return api.post('/posts', formData)
//   },

//   getExplore: (page = 1, limit = 12) =>
//     api.get(`/posts/explore?page=${page}&limit=${limit}`),

//   getUserPosts: (userId: string) =>
//     api.get(`/posts/user/${userId}`),

//   getById: (postId: string) =>
//     api.get(`/posts/${postId}`),

//   like: (postId: string) =>
//     api.post(`/posts/${postId}/like`),

//   delete: (postId: string) =>
//     api.delete(`/posts/${postId}`),

//   getComments: (postId: string) =>
//     api.get(`/posts/${postId}/comments`),

//   addComment: (postId: string, text: string) =>
//     api.post(`/posts/${postId}/comments`, { text }),

//   deleteComment: (commentId: string) =>
//     api.delete(`/comments/${commentId}`),

//   likeComment: (commentId: string) =>
//     api.post(`/comments/${commentId}/like`),
// }










// import { api } from '@/shared/api/instance'

// export const postApi = {
//   create: (data: { media: File; caption: string; location?: string }) => {
//     const formData = new FormData()
//     formData.append('media', data.media)
//     formData.append('caption', data.caption)
//     if (data.location) formData.append('location', data.location)
//     return api.post('/posts', formData)
//   },

//   getExplore: (page = 1, limit = 12) =>
//     api.get(`/posts/explore?page=${page}&limit=${limit}`),

//   getUserPosts: (userId: string) =>
//     api.get(`/posts/user/${userId}`),

//   getById: (postId: string) =>
//     api.get(`/posts/${postId}`),

//   like: (postId: string) =>
//     api.post(`/posts/${postId}/like`),

//   delete: (postId: string) =>
//     api.delete(`/posts/${postId}`),

//   getComments: (postId: string) =>
//     api.get(`/posts/${postId}/comments`),

//   addComment: (postId: string, text: string) =>
//     api.post(`/posts/${postId}/comments`, { text }),

//   deleteComment: (commentId: string) =>
//     api.delete(`/comments/${commentId}`),

//   likeComment: (commentId: string) =>
//     api.post(`/comments/${commentId}/like`),
// }
















// src/entities/post/api/postApi.ts
import { api } from '@/shared/api/instance'

export const postApi = {
  // Create new post
  create: (data: { media: File; caption: string; location?: string }) => {
    const formData = new FormData()
    formData.append('media', data.media)
    formData.append('caption', data.caption)
    if (data.location) formData.append('location', data.location)
    return api.post('/posts', formData)
  },

  // Get feed posts
  getFeed: (page = 1, limit = 12) =>
    api.get(`/posts/feed?page=${page}&limit=${limit}`),

  // Get saved posts
  getSaved: () =>
    api.get('/posts/saved'),

  // Get explore posts
  getExplore: (page = 1, limit = 12) =>
    api.get(`/posts/explore?page=${page}&limit=${limit}`),

  // Get user's posts
  getUserPosts: (userId: string) =>
    api.get(`/posts/user/${userId}`),

  // Get single post
  getById: (postId: string) =>
    api.get(`/posts/${postId}`),

  // Like/Unlike post
  like: (postId: string) =>
    api.post(`/posts/${postId}/like`),

  // Save/Unsave post
  save: (postId: string) =>
    api.post(`/posts/${postId}/save`),

  // Delete post
  delete: (postId: string) =>
    api.delete(`/posts/${postId}`),

  // Get post comments
  getComments: (postId: string) =>
    api.get(`/posts/${postId}/comments`),

  // Add comment
  addComment: (postId: string, text: string) =>
    api.post(`/posts/${postId}/comments`, { text }),

  // Delete comment
  deleteComment: (commentId: string) =>
    api.delete(`/comments/${commentId}`),

  // Like comment
  likeComment: (commentId: string) =>
    api.post(`/comments/${commentId}/like`),
}
