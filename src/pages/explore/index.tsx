// // pages/explore — kashf qilish gridi (placeholder)

// export default function ExplorePage() {
//   return (
//     <div className="py-6">
//       <h2 className="mb-4 text-lg font-semibold">Kashf qilish</h2>
//       <div className="grid grid-cols-3 gap-1 sm:gap-2">
//         {Array.from({ length: 12 }).map((_, i) => (
//           <div key={i} className="aspect-square rounded bg-gray-200" />
//         ))}
//       </div>
//     </div>
//   )
// }





// import { useNavigate } from 'react-router-dom';
// import { PATHS } from '@/shared/config/routes';

// export default function ExplorePage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* Search input - bosilganda SearchPage ga o'tadi */}
//       <div className="bg-[#0d0f12] px-8 py-5 flex justify-center">
//         <div
//           onClick={() => navigate(PATHS.SEARCH)}
//           className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px] cursor-text"
//         >
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <span className="text-[14.5px] text-[#a8a8a8]">Search</span>
//         </div>
//       </div>

//       {/* Grid */}
//       <div className="px-19.5">
//         <div className="grid grid-cols-3 gap-[1px]">
//           {Array.from({ length: 12 }).map((_, i) => {
//             const colIndex = i % 3;
//             let roundedClass = '';
//             if (colIndex === 0) roundedClass = 'rounded-l-[5px]';
//             else if (colIndex === 2) roundedClass = 'rounded-r-[5px]';

//             return (
//               <div
//                 key={i}
//                 className={`relative w-full h-[400px] cursor-pointer bg-[#262626] hover:opacity-90 transition-opacity ${roundedClass}`}
//               >
//                 <div className="absolute right-2 top-2">
//                   <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
//                     <path d="M5 3l14 9-14 9V3z" />
//                   </svg>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//     </div>
//   );
// }















import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { PATHS } from '@/shared/config/routes'
import { postApi } from '@/entities/post'
import { userApi } from '@/entities/user'
import { messageApi } from '@/entities/message'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'

const getFileUrl = (url?: string) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `${BASE_URL}${url}`
}

const getFirstMedia = (post: any) => {
  if (Array.isArray(post?.media)) return post.media[0]
  if (post?.media?.url) return post.media
  return null
}

export default function ExplorePage() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState<any>(null)
  const [commentText, setCommentText] = useState('')
  const [commentLoading, setCommentLoading] = useState(false)
  const [likedIds, setLikedIds] = useState<string[]>([])
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [heartPostId, setHeartPostId] = useState('')
  const [toast, setToast] = useState('')
  const [likesModalPost, setLikesModalPost] = useState<any>(null)
  const [sharePost, setSharePost] = useState<any>(null)
  const [shareQuery, setShareQuery] = useState('')
  const [shareUsers, setShareUsers] = useState<any[]>([])
  const [mediaIndex, setMediaIndex] = useState(0)
  const [replyTo, setReplyTo] = useState<any>(null)
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>([])

  const currentUserData = localStorage.getItem('user_data')
  const currentUser = currentUserData ? JSON.parse(currentUserData) : null

  useEffect(() => {
    const fetchExplore = async () => {
      setLoading(true)
      try {
        const res: any = await postApi.getExplore(1, 60)
        const data = res?.data || res
        const list = Array.isArray(data) ? data : data?.posts || data?.data || []
        const mediaPosts = list.filter((post: any) => getFirstMedia(post)?.url)
        setPosts(mediaPosts)
        setLikedIds(mediaPosts.filter((post: any) => post.isLiked).map((post: any) => post._id))
        setSavedIds(mediaPosts.filter((post: any) => post.isSaved).map((post: any) => post._id))
      } catch (err) {
        console.error('Explore yuklashda xatolik:', err)
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchExplore()
  }, [])

  const openPost = async (post: any) => {
    setMediaIndex(0)
    setSelectedPost(post)
    try {
      const [postRes, commentsRes] = await Promise.allSettled([
        postApi.getById(post._id),
        postApi.getComments(post._id),
      ])
      const postRaw: any = postRes.status === 'fulfilled' ? (postRes.value?.data || postRes.value) : post
      const freshPost = postRaw?.post || postRaw?.data || postRaw || post
      const commentsRaw: any = commentsRes.status === 'fulfilled' ? (commentsRes.value?.data || commentsRes.value) : null
      const comments = Array.isArray(commentsRaw) ? commentsRaw : commentsRaw?.comments || commentsRaw?.data || freshPost.comments || []
      setSelectedPost({ ...freshPost, comments, commentsCount: comments.length || freshPost.commentsCount })
    } catch (err) {
      console.error('Explore post detail xatolik:', err)
    }
  }

  const updatePost = (postId: string, patch: any) => {
    setPosts(prev => prev.map(post => post._id === postId ? { ...post, ...patch } : post))
    setSelectedPost((prev: any) => prev?._id === postId ? { ...prev, ...patch } : prev)
  }

  const handleLike = async (post: any) => {
    const postId = post._id
    const wasLiked = likedIds.includes(postId)
    setLikedIds(prev => wasLiked ? prev.filter(id => id !== postId) : [...prev, postId])
    updatePost(postId, {
      likesCount: wasLiked
        ? Math.max(0, (post.likesCount ?? post.likes?.length ?? 0) - 1)
        : (post.likesCount ?? post.likes?.length ?? 0) + 1,
    })

    try {
      await postApi.like(postId)
    } catch (err) {
      setLikedIds(prev => wasLiked ? [...prev, postId] : prev.filter(id => id !== postId))
      updatePost(postId, { likesCount: post.likesCount ?? post.likes?.length ?? 0 })
      console.error('Explore like xatolik:', err)
    }
  }

  const showHeart = (postId: string) => {
    setHeartPostId(postId)
    window.setTimeout(() => setHeartPostId(''), 900)
  }

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 1800)
  }

  const handleDoubleLike = (post: any) => {
    showHeart(post._id)
    if (!likedIds.includes(post._id)) handleLike(post)
  }

  const handleSave = async (post: any) => {
    const postId = post._id
    const wasSaved = savedIds.includes(postId)
    setSavedIds(prev => wasSaved ? prev.filter(id => id !== postId) : [...prev, postId])
    try {
      await postApi.save(postId)
    } catch (err) {
      setSavedIds(prev => wasSaved ? [...prev, postId] : prev.filter(id => id !== postId))
      console.error('Explore save xatolik:', err)
    }
  }

  const handleAddComment = async () => {
    if (!selectedPost || !commentText.trim()) return
    const text = commentText.trim()
    setCommentText('')
    setCommentLoading(true)

    const optimisticComment = {
      _id: `temp-${Date.now()}`,
      text: replyTo ? `@${getCommentName(replyTo)} ${text}` : text,
      author: {
        _id: currentUser?._id || currentUser?.id,
        username: currentUser?.username || 'you',
        avatar: currentUser?.avatar,
      },
    }
    setReplyTo(null)
    const nextComments = [...(selectedPost.comments || []), optimisticComment]
    updatePost(selectedPost._id, {
      comments: nextComments,
      commentsCount: (selectedPost.commentsCount ?? selectedPost.comments?.length ?? 0) + 1,
    })

    try {
      await postApi.addComment(selectedPost._id, text)
    } catch (err) {
      console.error('Explore comment xatolik:', err)
    } finally {
      setCommentLoading(false)
    }
  }

  const getAuthor = (post: any) => post?.author || post?.user || post?.owner || {}
  const getAuthorName = (post: any) => getAuthor(post)?.username || 'user'
  const getAuthorAvatar = (post: any) => getFileUrl(getAuthor(post)?.avatar)
  const getCommentName = (comment: any) =>
    comment?.author?.username || comment?.user?.username || comment?.username || 'user'
  const getCommentAvatar = (comment: any) =>
    getFileUrl(comment?.author?.avatar || comment?.user?.avatar)
  const getMediaType = (post: any) => {
    const media = Array.isArray(post?.media) ? post.media[mediaIndex] : getFirstMedia(post)
    const url = String(media?.url || '').toLowerCase()
    return media?.type === 'video' || url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.mov') ? 'video' : 'image'
  }
  const getActiveMedia = (post: any) => Array.isArray(post?.media) ? post.media[mediaIndex] || post.media[0] : getFirstMedia(post)
  const formatLikes = (post: any) => post.likesCount ?? post.likes?.length ?? 0

  const renderText = (text = '') => text.split(/(\s+)/).map((part, index) => {
    if (part.startsWith('#') && part.length > 1) {
      const tag = part.slice(1).replace(/[^\w._-]/g, '')
      return <button key={index} onClick={() => navigate(`/explore/tags/${encodeURIComponent(tag)}`)} className="text-[#0095f6] hover:underline">{part}</button>
    }
    if (part.startsWith('@') && part.length > 1) {
      const username = part.slice(1).replace(/[^\w._-]/g, '')
      return <button key={index} onClick={() => navigate(`/profile/${username}`)} className="text-[#0095f6] hover:underline">{part}</button>
    }
    return part
  })

  const handleCommentLike = async (comment: any) => {
    const id = String(comment._id)
    setLikedCommentIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
    try {
      if (!id.startsWith('temp-')) await postApi.likeComment(id)
    } catch {
      setLikedCommentIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
    }
  }

  useEffect(() => {
    if (!sharePost) return
    const timer = window.setTimeout(async () => {
      try {
        const res: any = shareQuery.trim()
          ? await userApi.search(shareQuery.trim())
          : await userApi.getSuggestions()
        const raw = res?.data || res
        setShareUsers(Array.isArray(raw) ? raw.slice(0, 8) : (raw?.users || raw?.data || []).slice(0, 8))
      } catch {
        setShareUsers([])
      }
    }, 250)

    return () => window.clearTimeout(timer)
  }, [shareQuery, sharePost])

  const handleShareToUser = async (user: any) => {
    if (!sharePost) return
    const media = getActiveMedia(sharePost)
    const mediaUrl = getFileUrl(media?.url)
    setSharePost(null)
    setShareQuery('')
    showToast('Sending...')
    try {
      await messageApi.sendSharedMedia(String(user._id || user.id), {
        text: sharePost.caption || 'Shared a post',
        postId: sharePost._id,
        mediaUrl,
        mediaType: media?.type === 'video' ? 'video' : 'image',
        caption: sharePost.caption,
        recipient: user,
      })
      showToast(`Sent to ${user.username || 'user'}`)
    } catch (err) {
      console.error('Explore share xatolik:', err)
      showToast('Send failed')
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white">
      {toast && (
        <div className="fixed left-1/2 top-5 z-[100] -translate-x-1/2 rounded-lg bg-[#262626] px-4 py-2 text-[13px] shadow-lg">
          {toast}
        </div>
      )}

      {/* Search input - bosilganda SearchPage ga o'tadi */}
      <div className="flex justify-center bg-[#0d0f12] px-8 py-5">
        <div
          onClick={() => navigate(PATHS.SEARCH)}
          className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px] cursor-text"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" strokeLinecap="round" />
          </svg>
          <span className="text-[14.5px] text-[#a8a8a8]">Search</span>
        </div>
      </div>

      {/* Grid */}
      <div className="px-[78px]">
        <div className="grid grid-cols-3 gap-[1px]">
          {loading ? Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="h-[400px] animate-pulse bg-[#262626]" />
          )) : posts.map((post, i) => {
            const colIndex = i % 3
            let roundedClass = ''
            if (colIndex === 0) roundedClass = 'rounded-l-[5px]'
            else if (colIndex === 2) roundedClass = 'rounded-r-[5px]'
            const media = getFirstMedia(post)
            const mediaUrl = getFileUrl(media?.url)
            const isVideo = media?.type === 'video'

            return (
              <div
                key={post._id || i}
                onClick={() => openPost(post)}
                className={`group relative w-full h-[400px] cursor-pointer overflow-hidden bg-[#262626] hover:opacity-90 transition-opacity ${roundedClass}`}
              >
                {heartPostId === post._id && (
                  <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 insta-heart-pop text-[96px] drop-shadow-2xl">❤️</div>
                )}
                {isVideo ? (
                  <video src={mediaUrl} className="h-full w-full object-cover" muted playsInline preload="metadata" />
                ) : (
                  <img src={mediaUrl} alt="post" className="h-full w-full object-cover" />
                )}
                {isVideo && (
                  <div className="absolute right-2 top-2">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
                      <path d="M5 3l14 9-14 9V3z" />
                    </svg>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <div className="flex h-full items-center justify-center gap-6 bg-black/35 text-[15px] font-bold">
                    <span>{post.likesCount ?? post.likes?.length ?? 0} likes</span>
                    <span>{post.commentsCount ?? post.comments?.length ?? 0} comments</span>
                  </div>
                </div>
                {Array.isArray(post.media) && post.media.length > 1 && (
                  <div className="absolute right-2 top-2">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
                    <path d="M4 4h12v12H4z" /><path d="M8 8h12v12H8z" />
                  </svg>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        {!loading && posts.length === 0 && (
          <p className="py-12 text-center text-[14px] text-[#a8a8a8]">Explore postlar hali kelmadi.</p>
        )}
      </div>

      {selectedPost && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 px-4" onClick={() => setSelectedPost(null)}>
          <div className="flex h-[86vh] w-full max-w-[980px] overflow-hidden rounded-xl bg-[#1a1a1a]" onClick={(e) => e.stopPropagation()}>
            <div className="relative flex flex-1 items-center justify-center bg-black">
              {heartPostId === selectedPost._id && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 insta-heart-pop text-[110px] drop-shadow-2xl">❤️</div>
              )}
              {getMediaType(selectedPost) === 'video' ? (
                <video onDoubleClick={() => handleDoubleLike(selectedPost)} src={getFileUrl(getActiveMedia(selectedPost)?.url)} className="h-full w-full object-contain" controls playsInline />
              ) : (
                <img onDoubleClick={() => handleDoubleLike(selectedPost)} src={getFileUrl(getActiveMedia(selectedPost)?.url)} alt="post" className="h-full w-full object-contain" />
              )}
              {Array.isArray(selectedPost.media) && selectedPost.media.length > 1 && (
                <>
                  <button
                    onClick={() => setMediaIndex(prev => Math.max(0, prev - 1))}
                    disabled={mediaIndex === 0}
                    className="absolute left-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-[24px] disabled:opacity-30"
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => setMediaIndex(prev => Math.min(selectedPost.media.length - 1, prev + 1))}
                    disabled={mediaIndex >= selectedPost.media.length - 1}
                    className="absolute right-4 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-[24px] disabled:opacity-30"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {selectedPost.media.map((_: any, index: number) => (
                      <span key={index} className={`h-1.5 w-1.5 rounded-full ${index === mediaIndex ? 'bg-white' : 'bg-white/40'}`} />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex w-[360px] shrink-0 flex-col border-l border-[#2a2a2a]">
              <div className="flex items-center gap-3 border-b border-[#2a2a2a] px-4 py-3">
                <button onClick={() => navigate(`/profile/${getAuthorName(selectedPost)}`)} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[13px] font-bold">
                    {getAuthorAvatar(selectedPost) ? (
                      <img src={getAuthorAvatar(selectedPost)} alt={getAuthorName(selectedPost)} className="h-full w-full object-cover" />
                    ) : getAuthorName(selectedPost).charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[14px] font-semibold">{getAuthorName(selectedPost)}</span>
                </button>
                <button onClick={() => setSelectedPost(null)} className="ml-auto hover:opacity-70">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                {selectedPost.caption && (
                  <div className="mb-4 flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[12px] font-bold">
                      {getAuthorAvatar(selectedPost) ? (
                        <img src={getAuthorAvatar(selectedPost)} alt={getAuthorName(selectedPost)} className="h-full w-full object-cover" />
                      ) : getAuthorName(selectedPost).charAt(0).toUpperCase()}
                    </div>
                    <p className="text-[14px]"><span className="font-semibold">{getAuthorName(selectedPost)}</span> {renderText(selectedPost.caption)}</p>
                  </div>
                )}

                {(selectedPost.comments || []).length === 0 ? (
                  <p className="py-8 text-center text-[14px] text-[#a8a8a8]">No comments yet.</p>
                ) : (
                  (selectedPost.comments || []).map((comment: any, index: number) => (
                    <div key={comment._id || index} className="mb-4 flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[11px] font-bold">
                        {getCommentAvatar(comment) ? (
                          <img src={getCommentAvatar(comment)} alt={getCommentName(comment)} className="h-full w-full object-cover" />
                        ) : getCommentName(comment).charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px]"><span className="font-semibold">{getCommentName(comment)}</span> {renderText(comment.text || comment.comment || comment.body)}</p>
                        <div className="mt-1 flex gap-4 text-[12px] font-semibold text-[#a8a8a8]">
                          <button onClick={() => { setReplyTo(comment); setCommentText('') }}>Reply</button>
                          <button onClick={() => handleCommentLike(comment)} className={likedCommentIds.includes(String(comment._id)) ? 'text-[#ed4956]' : ''}>
                            {likedCommentIds.includes(String(comment._id)) ? 'Liked' : 'Like'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-[#2a2a2a] px-4 py-3">
                <div className="mb-3 flex items-center gap-4">
                  <button onClick={() => handleLike(selectedPost)} className="hover:opacity-70">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill={likedIds.includes(selectedPost._id) ? '#ed4956' : 'none'} stroke={likedIds.includes(selectedPost._id) ? '#ed4956' : 'white'} strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" /></svg>
                  </button>
                  <button className="hover:opacity-70">
                    <img src="/imgs/cament.png" alt="comment" className="h-[24px] w-[24px]" />
                  </button>
                  <button onClick={() => setSharePost(selectedPost)} className="hover:opacity-70">
                    <img src="/imgs/send.png" alt="send" className="h-[24px] w-[26px]" />
                  </button>
                  <button onClick={() => handleSave(selectedPost)} className="ml-auto hover:opacity-70">
                    <svg width="27" height="27" viewBox="0 0 24 24" fill={savedIds.includes(selectedPost._id) ? 'white' : 'none'} stroke="white" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
                  </button>
                </div>
                <button onClick={() => setLikesModalPost(selectedPost)} className="mb-3 text-left text-[14px] font-semibold hover:opacity-70">{formatLikes(selectedPost)} {formatLikes(selectedPost) === 1 ? 'like' : 'likes'}</button>
                <div className="flex items-center gap-3 border-t border-[#2a2a2a] pt-3">
                  {replyTo && (
                    <button onClick={() => setReplyTo(null)} className="shrink-0 rounded-full bg-[#262626] px-3 py-1 text-[12px] text-[#a8a8a8]">
                      @{getCommentName(replyTo)} x
                    </button>
                  )}
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !commentLoading) handleAddComment() }}
                    placeholder="Add a comment..."
                    className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder-[#a8a8a8]"
                  />
                  <button onClick={handleAddComment} disabled={!commentText.trim() || commentLoading} className="text-[14px] font-semibold text-[#0095f6] disabled:opacity-40">Post</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {likesModalPost && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70" onClick={() => setLikesModalPost(null)}>
          <div className="w-[390px] overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#2a2a2a] px-4 py-3 text-center text-[16px] font-semibold">Likes</div>
            <div className="max-h-[360px] overflow-y-auto p-3">
              {(likesModalPost.likes || []).filter((like: any) => typeof like !== 'string').length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#a8a8a8]">Like bosgan userlar backenddan nom bilan kelmagan.</p>
              ) : (
                (likesModalPost.likes || []).filter((like: any) => typeof like !== 'string').map((like: any, index: number) => {
                  const user = like.user || like.author || like
                  return (
                    <button key={user._id || index} onClick={() => navigate(`/profile/${user.username}`)} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-[#262626]">
                      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[13px] font-bold">
                        {user.avatar ? <img src={getFileUrl(user.avatar)} alt={user.username} className="h-full w-full object-cover" /> : user.username?.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-[14px] font-semibold">{user.username || user.fullName || 'user'}</span>
                    </button>
                  )
                })
              )}
            </div>
          </div>
        </div>
      )}

      {sharePost && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70" onClick={() => setSharePost(null)}>
          <div className="w-[430px] overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#2a2a2a] px-4 py-3 text-center text-[16px] font-semibold">Share</div>
            <div className="border-b border-[#2a2a2a] px-4 py-3">
              <input
                value={shareQuery}
                onChange={(e) => setShareQuery(e.target.value)}
                placeholder="Search"
                className="w-full rounded-lg bg-[#262626] px-4 py-2 text-[14px] outline-none placeholder-[#a8a8a8]"
              />
            </div>
            <div className="max-h-[360px] overflow-y-auto p-3">
              {shareUsers.length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#a8a8a8]">User topilmadi.</p>
              ) : shareUsers.map((user) => (
                <button key={user._id || user.id} onClick={() => handleShareToUser(user)} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-[#262626]">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[13px] font-bold">
                    {user.avatar ? <img src={getFileUrl(user.avatar)} alt={user.username} className="h-full w-full object-cover" /> : user.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{user.username}</p>
                    {user.fullName && <p className="truncate text-[12px] text-[#a8a8a8]">{user.fullName}</p>}
                  </div>
                  <span className="rounded-lg bg-[#0095f6] px-4 py-1.5 text-[13px] font-semibold">Send</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  )
}














// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { userApi } from '@/entities/user'
// import { reelsApi } from '@/entities/reels/api/reelsApi'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getFileUrl = (url: any) => {
//   if (!url || typeof url !== 'string' || url.trim() === '') return ''
//   if (url.startsWith('http')) return url
//   return `${BASE_URL}${url}`
// }

// interface SearchUser {
//   _id: string
//   username: string
//   fullName?: string
//   avatar?: string
// }

// interface SearchReel {
//   _id: string
//   video: string | { url: string }
//   thumbnail?: string
//   caption: string
//   likes: number
//   comments: number
//   views: number
//   author: { username: string; avatar?: string }
// }

// export default function SearchPage() {
//   const navigate = useNavigate()

//   const [searchQuery, setSearchQuery] = useState('')
//   const [users, setUsers] = useState<SearchUser[]>([])
//   const [reels, setReels] = useState<SearchReel[]>([])
//   const [searching, setSearching] = useState(false)
//   const [activeTab, setActiveTab] = useState<'users' | 'reels'>('users')

//   // Debounced search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery.trim().length > 0) {
//         handleSearch(searchQuery)
//       } else {
//         setUsers([])
//         setReels([])
//       }
//     }, 300)

//     return () => clearTimeout(timer)
//   }, [searchQuery])

//   const handleSearch = async (query: string) => {
//     setSearching(true)
//     try {
//       // Search users
//       const usersData: any = await userApi.search(query)
//       const usersArray = Array.isArray(usersData) ? usersData : usersData.users || usersData.data || []
//       setUsers(usersArray.slice(0, 12))

//       // Search reels
//       const reelsData: any = await reelsApi.search(query)
//       const reelsArray = Array.isArray(reelsData) ? reelsData : reelsData.reels || reelsData.data || []
//       setReels(reelsArray.slice(0, 12))
//     } catch (err) {
//       console.error('Search xatolik:', err)
//       setUsers([])
//       setReels([])
//     } finally {
//       setSearching(false)
//     }
//   }

//   const getVideoThumbnail = (reel: SearchReel) => {
//     if (reel.thumbnail) return getFileUrl(reel.thumbnail)
//     if (typeof reel.video === 'string') return getFileUrl(reel.video)
//     if (reel.video?.url) return getFileUrl(reel.video.url)
//     return ''
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="max-w-[935px] mx-auto px-4 py-8">
//         {/* Search Box */}
//         <div className="mb-8">
//           <div className="flex items-center gap-2 bg-[#262626] rounded-full px-6 py-3 max-w-[500px]">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//               <circle cx="11" cy="11" r="8"></circle>
//               <path d="m21 21-4.35-4.35"></path>
//             </svg>
//             <input
//               type="text"
//               placeholder="Search users, hashtags, videos..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="bg-transparent text-[16px] text-white placeholder-[#a8a8a8] outline-none flex-1"
//               autoFocus
//             />
//             {searchQuery && (
//               <button onClick={() => setSearchQuery('')} className="text-[#a8a8a8] hover:text-white transition">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12"></path>
//                 </svg>
//               </button>
//             )}
//           </div>
//         </div>

//         {searchQuery.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-20 text-center">
//             <div className="w-20 h-20 rounded-full bg-[#262626] flex items-center justify-center mb-4">
//               <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <circle cx="11" cy="11" r="8"></circle>
//                 <path d="m21 21-4.35-4.35"></path>
//               </svg>
//             </div>
//             <h3 className="text-[24px] font-bold mb-2">Search for users, videos, and more</h3>
//             <p className="text-[14px] text-[#a8a8a8]">Find creators, reels, and content you love</p>
//           </div>
//         ) : searching ? (
//           <div className="flex justify-center py-10">
//             <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         ) : (
//           <>
//             {/* Tabs */}
//             {(users.length > 0 || reels.length > 0) && (
//               <div className="flex gap-6 mb-8 border-b border-[#2a2a2a]">
//                 <button
//                   onClick={() => setActiveTab('users')}
//                   className={`pb-4 font-semibold text-[14px] transition ${
//                     activeTab === 'users' ? 'text-white border-b-2 border-white' : 'text-[#a8a8a8] hover:text-white'
//                   }`}
//                 >
//                   Users ({users.length})
//                 </button>
//                 <button
//                   onClick={() => setActiveTab('reels')}
//                   className={`pb-4 font-semibold text-[14px] transition ${
//                     activeTab === 'reels' ? 'text-white border-b-2 border-white' : 'text-[#a8a8a8] hover:text-white'
//                   }`}
//                 >
//                   Videos ({reels.length})
//                 </button>
//               </div>
//             )}

//             {/* Users Results */}
//             {activeTab === 'users' && (
//               <>
//                 {users.length === 0 ? (
//                   <div className="text-center py-10">
//                     <p className="text-[14px] text-[#a8a8a8]">No users found for "{searchQuery}"</p>
//                   </div>
//                 ) : (
//                   <div className="space-y-3">
//                     {users.map((user) => (
//                       <button
//                         key={user._id}
//                         onClick={() => navigate(`/profile/${user.username}`)}
//                         className="w-full flex items-center gap-4 p-4 hover:bg-[#1a1a1a] rounded-lg transition text-left"
//                       >
//                         <div className="w-14 h-14 rounded-full bg-[#363636] overflow-hidden flex items-center justify-center text-white font-bold text-[18px] shrink-0">
//                           {user.avatar ? (
//                             <img src={getFileUrl(user.avatar)} alt={user.username} className="w-full h-full object-cover" />
//                           ) : (
//                             user.username?.charAt(0).toUpperCase()
//                           )}
//                         </div>
//                         <div className="flex-1">
//                           <p className="text-[14px] font-semibold">{user.username}</p>
//                           {user.fullName && <p className="text-[13px] text-[#a8a8a8]">{user.fullName}</p>}
//                         </div>
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </>
//             )}

//             {/* Reels Results */}
//             {activeTab === 'reels' && (
//               <>
//                 {reels.length === 0 ? (
//                   <div className="text-center py-10">
//                     <p className="text-[14px] text-[#a8a8a8]">No videos found for "{searchQuery}"</p>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-3 gap-2">
//                     {reels.map((reel) => (
//                       <button
//                         key={reel._id}
//                         onClick={() => navigate(`/reels/${reel._id}`)}
//                         className="relative aspect-[9/16] bg-black rounded-lg overflow-hidden group cursor-pointer"
//                       >
//                         {/* Thumbnail */}
//                         <img
//                           src={getVideoThumbnail(reel)}
//                           alt="reel"
//                           className="w-full h-full object-cover"
//                         />

//                         {/* Overlay */}
//                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
//                           <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
//                             <polygon points="5 3 19 12 5 21 5 3"></polygon>
//                           </svg>
//                         </div>

//                         {/* Stats */}
//                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
//                           <div className="flex items-center justify-between text-white text-[12px]">
//                             <div className="flex items-center gap-1">
//                               <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
//                                 <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//                               </svg>
//                               <span>{reel.likes}</span>
//                             </div>
//                             <div className="flex items-center gap-1">
//                               <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
//                                 <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
//                               </svg>
//                               <span>{reel.comments}</span>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Caption overlay on hover */}
//                         {reel.caption && (
//                           <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black to-transparent p-2 opacity-0 group-hover:opacity-100 transition">
//                             <p className="text-white text-[12px] line-clamp-2">{reel.caption}</p>
//                           </div>
//                         )}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   )
// }
