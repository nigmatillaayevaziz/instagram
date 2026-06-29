// // shared/lib/media.ts
// // Backend rasm yo'llari nisbiy keladi ("/uploads/..."). Shu helper ularni
// // to'liq URL ga aylantiradi. Bo'sh bo'lsa bo'sh string qaytaradi.

// import { ORIGIN_URL } from '@/shared/config/env'

// export const mediaUrl = (path?: string | null): string => {
//   if (!path) return ''
//   if (path.startsWith('http://') || path.startsWith('https://')) return path
//   return `${ORIGIN_URL}${path.startsWith('/') ? '' : '/'}${path}`
// }