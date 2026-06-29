// // features/post-like/model/store.ts
// // useLikePost — post like/unlike mutation

// import { useMutation } from '@tanstack/react-query'
// import { likeApi } from '../api/likeApi'

// export const useLikePost = () =>
//   useMutation({
//     mutationFn: (postId: string) => likeApi.toggle(postId),
//   })