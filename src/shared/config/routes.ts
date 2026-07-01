// shared/config/routes.ts
// Barcha path'lar shu yerda — string hardcode qilma hech qachon!

export const PATHS = {
  LOGIN: '/login',
  REGISTER: '/register',

  FEED: '/',
  SEARCH: '/search',
  EXPLORE: '/explore',
  REELS: '/reels',
  MESSAGES: '/messages',
  NOTIFICATIONS: '/notifications',
  CREATE: '/create',
  PROFILE: '/profile/:username',
  POST: '/p/:postId',
  HASHTAG: '/explore/tags/:tag',
  SETTINGS: '/accounts/edit',
} as const
  // Dynamic route yaratish uchun helper
  export const buildPath = {
    profile: (username: string) => `/profile/${username}`,
    post: (postId: string) => `/p/${postId}`,
    hashtag: (tag: string) => `/explore/tags/${encodeURIComponent(tag)}`,
  }












// // shared/config/routes.ts
// // Barcha path'lar shu yerda — string hardcode qilma hech qachon!

// export const PATHS = {
//     // Public routes
//     LOGIN: '/login',
//     REGISTER: '/register',
  
//     // Private routes
//     FEED: '/',
//     SEARCH: '/search',
//     EXPLORE: '/explore',
//     PROFILE: '/profile/:username',
//     POST: '/p/:postId',
//     HASHTAG: '/explore/tags/:tag',
//     SETTINGS: '/accounts/edit',
//   } as const

//   // Dynamic route yaratish uchun helper
//   export const buildPath = {
//     profile: (username: string) => `/profile/${username}`,
//     post: (postId: string) => `/p/${postId}`,
//     hashtag: (tag: string) => `/explore/tags/${encodeURIComponent(tag)}`,
//   }
