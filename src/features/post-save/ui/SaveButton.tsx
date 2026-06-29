// // features/post-save/ui/SaveButton.tsx
// // Bookmark tugmasi — post save / unsave.

// import { useState } from 'react'
// import { useSavePost } from '../model/store'
// import type { SaveResult } from '@/entities/post'

// interface SaveButtonProps {
//   postId: string
//   isSaved: boolean
//   onToggled?: (result: SaveResult) => void
// }

// export const SaveButton = ({ postId, isSaved, onToggled }: SaveButtonProps) => {
//   const { mutate, isPending } = useSavePost()
//   const [saved, setSaved] = useState(isSaved)

//   const onClick = () => {
//     mutate(postId, {
//       onSuccess: (result) => {
//         setSaved(result.isSaved)
//         onToggled?.(result)
//       },
//     })
//   }

//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       disabled={isPending}
//       aria-label="Saqlash"
//       className="text-gray-900 transition hover:opacity-60"
//     >
//       <svg width="24" height="24" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
//         <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
//       </svg>
//     </button>
//   )
// }