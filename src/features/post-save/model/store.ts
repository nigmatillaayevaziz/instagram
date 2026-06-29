// // features/post-save/model/store.ts
// // useSavePost — saqlash/bekor qilish mutation. Saqlanganlar ro'yxatini yangilaydi.

// import { useMutation, useQueryClient } from '@tanstack/react-query'
// import { saveApi } from '../api/saveApi'

// export const useSavePost = () => {
//   const queryClient = useQueryClient()
//   return useMutation({
//     mutationFn: (postId: string) => saveApi.toggle(postId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['posts', 'saved'] })
//     },
//   })
// }