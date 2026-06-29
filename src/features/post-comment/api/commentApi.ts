// // features/post-comment/api/commentApi.ts
// // Komment endpointlari — ro'yxat, qo'shish, like, o'chirish

// import { api } from '@/shared/api/instance'
// import type { Comment } from '@/entities/comment'
// import type { LikeResult } from '@/entities/post'

// interface AddCommentBody {
//   text: string
//   parentComment?: string | null
// }

// export const commentApi = {
//   // GET /posts/{postId}/comments
//   list: (postId: string) => api.get<Comment[]>(`/posts/${postId}/comments`),

//   // POST /posts/{postId}/comments
//   add: (postId: string, body: AddCommentBody) =>
//     api.post<Comment>(`/posts/${postId}/comments`, body),

//   // POST /comments/{id}/like
//   like: (commentId: string) =>
//     api.post<LikeResult>(`/comments/${commentId}/like`),

//   // DELETE /comments/{id}
//   remove: (commentId: string) =>
//     api.delete<{ message: string }>(`/comments/${commentId}`),
// }