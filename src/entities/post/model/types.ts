// / entities/post/model/types.ts
// // Post entity tiplari — Swagger + real API javoblari asosida

import type { User } from '@/entities/user'

export interface PostMedia {
  url: string
  type: 'image' | 'video'
  _id?: string
}

export interface Post {
  _id: string
  author: User
  caption?: string
  location?: string
  media: PostMedia[]
  likes: string[]
  hashtags?: string[]
  comments?: unknown[]
  likesCount: number
  isLiked?: boolean
  isSaved?: boolean
  createdAt?: string
}

// // GET /posts/feed — sahifalangan javob
// export interface FeedResponse {
//   posts: Post[]
//   page: number
//   totalPages: number
//   hasMore: boolean
// }

// // POST /posts/{id}/like javobi
// export interface LikeResult {
//   isLiked: boolean
//   likesCount: number
// }

// // POST /posts/{id}/save javobi
// export interface SaveResult {
//   isSaved: boolean
// }