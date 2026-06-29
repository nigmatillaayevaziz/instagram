// features/auth/api/authApi.ts
// Auth endpointlari — global api instance orqali

import { api } from '@/shared/api/instance'
import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../model/types'

export const authApi = {
  // POST /auth/login — email yoki username bilan kirish
  login: (body: LoginRequest) => api.post<AuthResponse>('/auth/login', body),

  // POST /auth/register — yangi akkaunt yaratish
  register: (body: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', body),

  // GET /auth/me — joriy foydalanuvchi (token kerak)
  me: () => api.get<AuthUser>('/auth/me'),
}



// // features/auth/api/authApi.ts
// // Auth endpointlari — global `api` instance orqali

// import { api } from '@/shared/api/instance'
// import type {
//   AuthResponse,
//   AuthUser,
//   LoginRequest,
//   RegisterRequest,
// } from '../model/types'

// export const authApi = {
//   // POST /auth/login — email yoki username bilan kirish
//   login: (body: LoginRequest) => api.post<AuthResponse>('/auth/login', body),

//   // POST /auth/register — yangi akkaunt yaratish
//   register: (body: RegisterRequest) =>
//     api.post<AuthResponse>('/auth/register', body),

//   // GET /auth/me — joriy foydalanuvchi (token kerak)
//   me: () => api.get<AuthUser>('/auth/me'),
// }






// // entities/user/api/userApi.ts
// import { api } from '@/shared/api/instance'
// import type { User } from '../model/types'

// export const userApi = {
//   // Get user by username
//   getByUsername: async (username: string): Promise<User> => {
//     try {
//       const res = await api.get<User>(`/users/${username}`);
//       return (res as any).data || res;
//     } catch (error) {
//       return { status: 404 } as any;
//     }
//   },

//   // Search users
//   search: (query: string): Promise<User[]> =>
//     api.get<User[]>(`/users?search=${encodeURIComponent(query)}`).then(res => (res as any).data || res),

//   // Get user suggestions
//   getSuggestions: () =>
//     api.get(`/users/suggestions`),

//   // Get user's posts
//   getUserPosts: (userId: string) =>
//     api.get(`/api/posts/user/${userId}`),

//   // Follow user
//   follow: (userId: string) =>
//     api.post(`/users/${userId}/follow`),

//   // Get followers
//   getFollowers: (userId: string) =>
//     api.get(`/users/${userId}/followers`),

//   // Get following
//   getFollowing: (userId: string) =>
//     api.get(`/users/${userId}/following`),

//   // Block user
//   block: (userId: string) =>
//     api.post(`/users/${userId}/block`),

//   // Report user
//   report: (userId: string) =>
//     api.post(`/users/${userId}/report`),

//   // Update profile
//   updateProfile: (data: {
//     fullName?: string;
//     bio?: string;
//     website?: string;
//     username?: string;
//     avatar?: File;
//   }) => {
//     const formData = new FormData();
//     if (data.fullName) formData.append('fullName', data.fullName);
//     if (data.bio) formData.append('bio', data.bio);
//     if (data.website) formData.append('website', data.website);
//     if (data.username) formData.append('username', data.username);
//     if (data.avatar) formData.append('avatar', data.avatar);

//     return api.put('/users/profile', formData);
//   },
// }