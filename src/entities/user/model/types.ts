// // entities/user/model/types.ts
// export interface User {
//   _id: string
//   username: string
//   fullName: string
//   avatar: string
// }





// // entities/user/model/types.ts
// export interface User {
//   _id: string
//   username: string
//   fullName: string
//   email?: string
//   avatar: string
//   bio?: string
//   website?: string
//   gender?: 'male' | 'female'
//   followers: string[] // Backend string massiv qaytaryapti
//   following: string[] // Backend string massiv qaytaryapti
//   isPrivate?: boolean
// }







// entities/user/model/types.ts
// Foydalanuvchi entity'sining tiplari — Swagger + real API javoblari asosida

// Ro'yxat/qidiruv/follower kartochkalarida ishlatiladigan qisqa user
export interface User {
  _id: string
  username: string
  fullName: string
  avatar?: string
}

// GET /users/{username} — profil sahifasi uchun to'liq ma'lumot
export interface UserProfile extends User {
  email?: string
  bio?: string
  website?: string
  gender?: 'male' | 'female' | 'other' | ''
  isPrivate?: boolean
  postCount: number
  followersCount: number
  followingCount: number
  isFollowing: boolean
}

// POST /users/{id}/follow javobi
export interface FollowResult {
  following: boolean
  followersCount: number
}