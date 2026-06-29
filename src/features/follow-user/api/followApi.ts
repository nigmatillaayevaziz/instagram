// // features/follow-user/api/followApi.ts
// // Follow / Unfollow — bitta endpoint toggle qiladi

// import { api } from '@/shared/api/instance'
// import type { FollowResult } from '@/entities/user'

// export const followApi = {
//   // POST /users/{id}/follow — agar obuna bo'lgan bo'lsa bekor qiladi
//   toggle: (userId: string) =>
//     api.post<FollowResult>(`/users/${userId}/follow`),
// }