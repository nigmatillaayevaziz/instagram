// // features/post-comment/ui/CommentForm.tsx
// // Komment yozish formasi — Enter yoki "Joylash" bilan yuboradi.

// import { useState } from 'react'
// import type { FormEvent } from 'react'
// import { useAddComment } from '../model/store'

// interface CommentFormProps {
//   postId: string
//   onAdded?: () => void
// }

// export const CommentForm = ({ postId, onAdded }: CommentFormProps) => {
//   const [text, setText] = useState('')
//   const { mutate, isPending } = useAddComment(postId)

//   const onSubmit = (e: FormEvent) => {
//     e.preventDefault()
//     const value = text.trim()
//     if (!value) return
//     mutate(value, {
//       onSuccess: () => {
//         setText('')
//         onAdded?.()
//       },
//     })
//   }

//   return (
//     <form onSubmit={onSubmit} className="flex items-center gap-2">
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Komment qoʻshish…"
//         className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
//       />
//       <button
//         type="submit"
//         disabled={!text.trim() || isPending}
//         className="text-sm font-semibold text-sky-500 transition disabled:opacity-40"
//       >
//         Joylash
//       </button>
//     </form>
//   )
// }