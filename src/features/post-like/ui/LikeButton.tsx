// // features/post-like/ui/LikeButton.tsx
// // Yurakcha tugmasi — like/unlike. Natijani onToggled orqali yuqoriga uzatadi.

// import { useState } from 'react'
// import { useLikePost } from '../model/store'
// import type { LikeResult } from '@/entities/post'

// interface LikeButtonProps {
//   postId: string
//   isLiked: boolean
//   onToggled?: (result: LikeResult) => void
// }

// export const LikeButton = ({ postId, isLiked, onToggled }: LikeButtonProps) => {
//   const { mutate, isPending } = useLikePost()
//   const [liked, setLiked] = useState(isLiked)

//   const onClick = () => {
//     mutate(postId, {
//       onSuccess: (result) => {
//         setLiked(result.isLiked)
//         onToggled?.(result)
//       },
//     })
//   }

//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       disabled={isPending}
//       aria-label="Layk"
//       className={`transition hover:opacity-60 ${liked ? 'text-red-500' : 'text-gray-900'}`}
//     >
//       <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
//         <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//       </svg>
//     </button>
//   )
// }