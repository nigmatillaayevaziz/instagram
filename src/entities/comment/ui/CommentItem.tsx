
// // entities/comment/ui/CommentItem.tsx
// // Bitta komment qatori — avatar + matn + like va o'chirish (slot orqali).

// import { Link } from 'react-router-dom'
// import { UserAvatar } from '@/entities/user'
// import { buildPath } from '@/shared/config/routes'
// import type { Comment } from '../model/types'

// interface CommentItemProps {
//   comment: Comment
//   isLiked: boolean
//   likesCount: number
//   onToggleLike?: () => void
//   canDelete?: boolean
//   onDelete?: () => void
// }

// export const CommentItem = ({
//   comment,
//   isLiked,
//   likesCount,
//   onToggleLike,
//   canDelete,
//   onDelete,
// }: CommentItemProps) => {
//   return (
//     <div className="flex items-start gap-3 px-1 py-2">
//       <Link to={buildPath.profile(comment.author.username)}>
//         <UserAvatar src={comment.author.avatar} username={comment.author.username} size={32} />
//       </Link>

//       <div className="min-w-0 flex-1">
//         <p className="text-sm">
//           <Link
//             to={buildPath.profile(comment.author.username)}
//             className="font-semibold"
//           >
//             {comment.author.username}
//           </Link>{' '}
//           {comment.text}
//         </p>
//         <div className="mt-0.5 flex items-center gap-3 text-xs text-gray-400">
//           {likesCount > 0 && <span>{likesCount} layk</span>}
//           {canDelete && (
//             <button type="button" onClick={onDelete} className="hover:text-red-500">
//               O'chirish
//             </button>
//           )}
//         </div>
//       </div>

//       <button
//         type="button"
//         onClick={onToggleLike}
//         aria-label="Layk"
//         className={`mt-1 transition ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
//       >
//         <svg width="14" height="14" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
//           <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//         </svg>
//       </button>
//     </div>
//   )
// }
