// entities/user/ui/UserAvatar.tsx
interface UserAvatarProps {
  src?: string
  username: string
  size?: number
  className?: string
}

export const UserAvatar = ({ src, username, size = 36, className = '' }: UserAvatarProps) => {
  const style = { width: size, height: size }

  if (src) {
    return (
      <img
        src={src}
        alt={username}
        style={style}
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      style={style}
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-gray-300 to-gray-400 text-sm font-semibold uppercase text-white ${className}`}
    >
      {username.charAt(0)}
    </div>
  )
}







// // entities/user/ui/UserAvatar.tsx
// // Foydalanuvchi avatari — rasm bo'lmasa username bosh harfini ko'rsatadi

// import { mediaUrl } from '@/shared/lib/media'

// interface UserAvatarProps {
//   src?: string
//   username: string
//   size?: number
//   className?: string
// }

// export const UserAvatar = ({ src, username, size = 36, className = '' }: UserAvatarProps) => {
//   const style = { width: size, height: size }
//   const url = mediaUrl(src)

//   if (url) {
//     return (
//       <img
//         src={url}
//         alt={username}
//         style={style}
//         className={`shrink-0 rounded-full object-cover ${className}`}
//       />
//     )
//   }

//   return (
//     <div
//       style={style}
//       className={`flex shrink-0 items-center justify-center rounded-full bg-linear-to-tr from-gray-300 to-gray-400 text-sm font-semibold uppercase text-white ${className}`}
//     >
//       {username.charAt(0)}
//     </div>
//   )
// }