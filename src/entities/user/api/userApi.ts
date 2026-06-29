// // entities/user/api/userApi.ts
// import { api } from '@/shared/api/instance'
// import type { User } from '../model/types'

// export const userApi = {
//   search: (query: string) =>
//     api.get<User[]>(`/users?search=${encodeURIComponent(query)}`),
// }











// // entities/user/api/userApi.ts
// import { api } from '@/shared/api/instance'
// import type { User } from '../model/types'

// export const userApi = {
//   search: async (query: string): Promise<User[]> => {
//     const response = await api.get<User[]>(`/users?search=${encodeURIComponent(query)}`)
//     // Agar sening api instansiyang srazy data qaytarsa (response.data shart bo'lmasa), shunchaki return response qilsang ham bo'ladi
//     return (response as any).data || response
//   },

//   getByUsername: async (username: string): Promise<User> => {
//     // Diqqat! Agar sening backend'ingda endpoint /users/username/:username emas, 
//     // shunchaki /users/:username bo'lsa, pastdagi URL'ni `/users/${username}` qilib qo'y!
//     const response = await api.get<User>(`/users/username/${username}`)
//     return (response as any).data || response
//   }
// }



// // entities/user/api/userApi.ts
// import { api } from '@/shared/api/instance'
// import type { User } from '../model/types'

// export const userApi = {
//   search: (query: string): Promise<User[]> =>
//     api.get<User[]>(`/users?search=${encodeURIComponent(query)}`).then(res => (res as any).data || res),

//   // Mana buni mutlaqo toza yozdik, xato kelsa to'g'ri catch block'ga tushadi
//   getByUsername: async (username: string): Promise<User> => {
//     try {
//       const res = await api.get<User>(`/users/${username}`);
//       return (res as any).data || res;
//     } catch (error) {
//       // Agar backend 404 bersa, uni boshqarish uchun shunday qaytaramiz
//       return { status: 404 } as any;
//     }
//   },
// }






// entities/user/api/userApi.ts
// import { api } from '@/shared/api/instance'
// import type { User } from '../model/types'

// export const userApi = {
//   search: (query: string): Promise<User[]> =>
//     api.get<User[]>(`/users?search=${encodeURIComponent(query)}`).then(res => (res as any).data || res),

//   // Mana buni mutlaqo toza yozdik, xato kelsa to'g'ri catch block'ga tushadi
//   getByUsername: async (username: string): Promise<User> => {
//     try {
//       const res = await api.get<User>(`/users/${username}`);
//       return (res as any).data || res;
//     } catch (error) {
//       // Agar backend 404 bersa, uni boshqarish uchun shunday qaytaramiz
//       return { status: 404 } as any;
//     }
//   },

//   // Block user (YANGI QO'SHILDI)
//   block: (userId: string) =>
//     api.post(`/users/${userId}/block`),
// }




















// import { api } from '@/shared/api/instance'

// export const storyApi = {
//   // GET /api/stories/user/:userId — User'ga tegishli story'larni olish
//   getByUser: (userId: string) => 
//     api.get(`/api/stories/user/${userId}`).then(res => (res as any).data || res),

//   // POST /api/stories — Yangi story yuklash (multipart/form-data)
//   create: (file: File, caption: string = '') => {
//     const formData = new FormData();
//     formData.append('media', file);
//     formData.append('caption', caption);
//     return api.post('/api/stories', formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     });
//   },

//   // DELETE /api/stories/:id — O'zining story'sini o'chirish
//   delete: (storyId: string) => 
//     api.delete(`/api/stories/${storyId}`),
// }











// import { api } from '@/shared/api/instance'
// import type { User } from '../model/types'

// export const userApi = {
//   search: (query: string): Promise<User[]> =>
//     api.get<User[]>(`/users?search=${encodeURIComponent(query)}`).then(res => (res as any).data || res),

//   getByUsername: async (username: string): Promise<User> => {
//     try {
//       const res = await api.get<User>(`/users/${username}`)
//       return (res as any).data || res
//     } catch (error) {
//       return { status: 404 } as any
//     }
//   },

//   block: (userId: string) =>
//     api.post(`/users/${userId}/block`),
// }








// entities/user/api/userApi.ts
import { api } from '@/shared/api/instance'
import type { User } from '../model/types'

export const userApi = {
  // Get user by username
  getByUsername: async (username: string): Promise<User> => {
    try {
      const res = await api.get<User>(`/users/${username}`)
      return (res as any).data || res
    } catch (error) {
      return { status: 404 } as any
    }
  },

  // Search users
  search: (query: string): Promise<User[]> =>
    api.get<User[]>(`/users?search=${encodeURIComponent(query)}`).then(res => (res as any).data || res),

  // Get user suggestions
  getSuggestions: () =>
    api.get(`/users/suggestions`),

  // Get user's posts
  getUserPosts: (userId: string) =>
    api.get(`/api/posts/user/${userId}`),

  // Follow user
  follow: (userId: string) =>
    api.post(`/users/${userId}/follow`),

  // Get followers
  getFollowers: (userId: string) =>
    api.get(`/users/${userId}/followers`),

  // Get following
  getFollowing: (userId: string) =>
    api.get(`/users/${userId}/following`),

  // Block user
  block: (userId: string) =>
    api.post(`/users/${userId}/block`),

  // Report user
  report: (userId: string) =>
    api.post(`/users/${userId}/report`),

  // Update profile
  updateProfile: (data: {
    fullName?: string
    bio?: string
    website?: string
    username?: string
    avatar?: File
  }) => {
    const formData = new FormData()
    if (data.fullName) formData.append('fullName', data.fullName)
    if (data.bio) formData.append('bio', data.bio)
    if (data.website) formData.append('website', data.website)
    if (data.username) formData.append('username', data.username)
    if (data.avatar) formData.append('avatar', data.avatar)

    return api.put('/users/profile', formData)
  },
}


















// // entities/user/api/userApi.ts
// // User endpointlari — global `api` instance orqali

// import { api } from '@/shared/api/instance'
// import type { User, UserProfile } from '../model/types'

// export const userApi = {
//   // GET /users?search=... — username/fullName bo'yicha qidirish
//   search: (query: string) =>
//     api.get<User[]>(`/users?search=${encodeURIComponent(query)}`),

//   // GET /users/suggestions — follow uchun tavsiyalar
//   suggestions: () => api.get<User[]>('/users/suggestions'),

//   // GET /users/{username} — profilni username bo'yicha olish (to'liq ma'lumot)
//   getByUsername: (username: string) =>
//     api.get<UserProfile>(`/users/${encodeURIComponent(username)}`),

//   // GET /users/{id}/followers — foydalanuvchining obunachilari
//   getFollowers: (userId: string) =>
//     api.get<User[]>(`/users/${userId}/followers`),

//   // GET /users/{id}/following — foydalanuvchi obuna bo'lganlar
//   getFollowing: (userId: string) =>
//     api.get<User[]>(`/users/${userId}/following`),
// }