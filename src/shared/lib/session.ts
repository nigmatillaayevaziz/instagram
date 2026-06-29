// shared/lib/session.ts
// Token bor yoki yo'qligini tekshiradi — PrivateRoute shu yerdan o'qiydi

// const TOKEN_KEY = 'access_token'

// export const session = {
//   getToken: (): string | null => localStorage.getItem(TOKEN_KEY),

//   setToken: (token: string): void => localStorage.setItem(TOKEN_KEY, token),

//   removeToken: (): void => localStorage.removeItem(TOKEN_KEY),

//   isAuthenticated: (): boolean => !!localStorage.getItem(TOKEN_KEY),
// }




const TOKEN_KEY = 'access_token'
const USER_KEY = 'user_data' // Foydalanuvchi ma'lumotlarini saqlash uchun

export const session = {
  // Token bilan ishlash
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),

  setToken: (token: string): void => localStorage.setItem(TOKEN_KEY, token),

  removeToken: (): void => localStorage.removeItem(TOKEN_KEY),

  // Auth holatini tekshirish (token borligi + bo'sh emasligi)
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem(TOKEN_KEY)
    return !!token && token !== 'undefined'
  },

  // Foydalanuvchi ma'lumotlari bilan ishlash
  setUser: (user: any): void => localStorage.setItem(USER_KEY, JSON.stringify(user)),

getUser: () => {
  const data = localStorage.getItem(USER_KEY)
  if (!data || data === 'undefined') return null
  return JSON.parse(data)
},

  removeUser: (): void => localStorage.removeItem(USER_KEY),

  // To'liq chiqib ketish (Logout)
  clear: (): void => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }
}