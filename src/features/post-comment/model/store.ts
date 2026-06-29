// // features/post-comment/model/store.ts
// // Komment query va mutationlari

// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
// import { commentApi } from '../api/commentApi'

// // GET — postning kommentlari
// export const useComments = (postId: string, enabled = true) =>
//   useQuery({
//     queryKey: ['comments', postId],
//     queryFn: () => commentApi.list(postId),
//     enabled: enabled && !!postId,
//   })

// // POST — komment qo'shish
// export const useAddComment = (postId: string) => {
//   const queryClient = useQueryClient()
//   return useMutation({
//     mutationFn: (text: string) => commentApi.add(postId, { text }),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['comments', postId] })
//     },
//   })
// }

// // POST — komment like / unlike
// export const useLikeComment = (postId: string) => {
//   const queryClient = useQueryClient()
//   return useMutation({
//     mutationFn: (commentId: string) => commentApi.like(commentId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['comments', postId] })
//     },
//   })
// }

// // DELETE — komment o'chirish
// export const useDeleteComment = (postId: string) => {
//   const queryClient = useQueryClient()
//   return useMutation({
//     mutationFn: (commentId: string) => commentApi.remove(commentId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['comments', postId] })
//     },
//   })
// }