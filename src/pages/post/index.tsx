import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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

const getActiveMedia = (post: any, index: number) => {
  if (Array.isArray(post?.media)) return post.media[index] || post.media[0]
  return getFirstMedia(post)
}

const getAuthor = (post: any) => post?.author || post?.user || post?.owner || {}
const getName = (user: any) => user?.username || 'user'
const getMediaType = (post: any) => {
  const media = getFirstMedia(post)
  const url = String(media?.url || '').toLowerCase()
  return media?.type === 'video' || url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.mov') ? 'video' : 'image'
}
const getCommentAuthor = (comment: any) => comment?.author || comment?.user || comment?.owner || {}

export default function PostPage() {
  const { postId } = useParams<{ postId: string }>()
  const navigate = useNavigate()
  const [post, setPost] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [commentText, setCommentText] = useState('')
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [heartVisible, setHeartVisible] = useState(false)
  const [toast, setToast] = useState('')
  const [likesOpen, setLikesOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [shareQuery, setShareQuery] = useState('')
  const [shareUsers, setShareUsers] = useState<any[]>([])
  const [replyTo, setReplyTo] = useState<any>(null)
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>([])
  const [optionsOpen, setOptionsOpen] = useState(false)
  const [mediaIndex, setMediaIndex] = useState(0)

  const currentUserData = localStorage.getItem('user_data')
  const currentUser = currentUserData ? JSON.parse(currentUserData) : null

  useEffect(() => {
    const fetchPost = async () => {
      if (!postId) return
      setLoading(true)
      try {
        const [postRes, commentsRes] = await Promise.allSettled([
          postApi.getById(postId),
          postApi.getComments(postId),
        ])
        const postRaw: any = postRes.status === 'fulfilled' ? (postRes.value?.data || postRes.value) : null
        const freshPost = postRaw?.post || postRaw?.data || postRaw
        const commentsRaw: any = commentsRes.status === 'fulfilled' ? (commentsRes.value?.data || commentsRes.value) : null
        const comments = Array.isArray(commentsRaw) ? commentsRaw : commentsRaw?.comments || commentsRaw?.data || freshPost?.comments || []
        setPost({ ...freshPost, comments, commentsCount: comments.length || freshPost?.commentsCount })
        setMediaIndex(0)
        setLiked(!!freshPost?.isLiked)
        setSaved(!!freshPost?.isSaved)
      } catch (err) {
        console.error('Post yuklashda xatolik:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [postId])

  const handleLike = async () => {
    if (!post) return
    const wasLiked = liked
    setLiked(!wasLiked)
    setPost((prev: any) => ({
      ...prev,
      likesCount: wasLiked ? Math.max(0, (prev.likesCount ?? prev.likes?.length ?? 0) - 1) : (prev.likesCount ?? prev.likes?.length ?? 0) + 1,
    }))
    try {
      await postApi.like(post._id)
    } catch {
      setLiked(wasLiked)
    }
  }

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 1800)
  }

  const handleDoubleLike = () => {
    setHeartVisible(true)
    window.setTimeout(() => setHeartVisible(false), 900)
    if (!liked) handleLike()
  }

  const handleSave = async () => {
    if (!post) return
    const wasSaved = saved
    setSaved(!wasSaved)
    try {
      await postApi.save(post._id)
    } catch {
      setSaved(wasSaved)
    }
  }

  const handleAddComment = async () => {
    if (!post || !commentText.trim()) return
    const text = commentText.trim()
    setCommentText('')
    setReplyTo(null)
    const optimistic = {
      _id: `temp-${Date.now()}`,
      text: replyTo ? `@${getName(getCommentAuthor(replyTo))} ${text}` : text,
      author: {
        username: currentUser?.username || 'you',
        avatar: currentUser?.avatar,
      },
    }
    setPost((prev: any) => ({
      ...prev,
      comments: [...(prev.comments || []), optimistic],
      commentsCount: (prev.commentsCount ?? prev.comments?.length ?? 0) + 1,
    }))
    try {
      await postApi.addComment(post._id, text)
    } catch (err) {
      console.error('Comment xatolik:', err)
    }
  }

  const renderText = (text = '') => {
    return text.split(/(\s+)/).map((part, index) => {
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
  }

  const handleCommentLike = async (comment: any) => {
    const id = String(comment._id)
    setLikedCommentIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
    try {
      if (!id.startsWith('temp-')) await postApi.likeComment(id)
    } catch {
      setLikedCommentIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
    }
  }

  const copyPostLink = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/p/${post._id}`)
    setOptionsOpen(false)
    showToast('Link copied')
  }

  const hidePost = () => {
    const saved = localStorage.getItem('hidden_post_ids')
    const ids = saved ? JSON.parse(saved) : []
    localStorage.setItem('hidden_post_ids', JSON.stringify(Array.from(new Set([...ids, post._id]))))
    setOptionsOpen(false)
    showToast('Post hidden')
  }

  useEffect(() => {
    if (!shareOpen) return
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
  }, [shareOpen, shareQuery])

  const handleShareToUser = async (user: any) => {
    if (!post) return
    const media = getActiveMedia(post, mediaIndex)
    const mediaUrl = getFileUrl(media?.url)
    setShareOpen(false)
    setShareQuery('')
    showToast('Sending...')
    try {
      await messageApi.sendSharedMedia(String(user._id || user.id), {
        text: post.caption || 'Shared a post',
        postId: post._id,
        mediaUrl,
        mediaType: media?.type === 'video' ? 'video' : 'image',
        caption: post.caption,
        recipient: user,
      })
      showToast(`Sent to ${user.username || 'user'}`)
    } catch (err) {
      console.error('Share message xatolik:', err)
      showToast('Send failed')
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0f12]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0d0f12] text-white">
        <p className="text-[16px] text-[#a8a8a8]">Post topilmadi.</p>
        <button onClick={() => navigate(-1)} className="mt-4 rounded-lg bg-[#262626] px-5 py-2 text-[14px] font-semibold">Back</button>
      </div>
    )
  }

  const author = getAuthor(post)
  const authorAvatar = getFileUrl(author.avatar)
  const activeMedia = getActiveMedia(post, mediaIndex)
  const mediaUrl = getFileUrl(activeMedia?.url)
  const mediaItems = Array.isArray(post?.media) ? post.media : []
  const likesCount = post.likesCount ?? post.likes?.length ?? 0

  return (
    <div className="min-h-screen bg-[#0d0f12] px-6 py-10 text-white">
      {toast && (
        <div className="fixed left-1/2 top-5 z-[100] -translate-x-1/2 rounded-lg bg-[#262626] px-4 py-2 text-[13px] shadow-lg">
          {toast}
        </div>
      )}
      <div className="mx-auto flex h-[82vh] max-w-[980px] overflow-hidden rounded-xl bg-[#1a1a1a]">
        <div className="relative flex flex-1 items-center justify-center bg-black">
          {heartVisible && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 insta-heart-pop text-[110px] drop-shadow-2xl">❤️</div>
          )}
          {(activeMedia?.type === 'video' || getMediaType(post) === 'video') ? (
            <video onDoubleClick={handleDoubleLike} src={mediaUrl} className="h-full w-full object-contain" controls playsInline />
          ) : (
            <img onDoubleClick={handleDoubleLike} src={mediaUrl} alt="post" className="h-full w-full object-contain" />
          )}
          {mediaItems.length > 1 && (
            <>
              <button
                onClick={() => setMediaIndex(prev => Math.max(0, prev - 1))}
                disabled={mediaIndex === 0}
                className="absolute left-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-[24px] disabled:opacity-30"
              >
                ‹
              </button>
              <button
                onClick={() => setMediaIndex(prev => Math.min(mediaItems.length - 1, prev + 1))}
                disabled={mediaIndex >= mediaItems.length - 1}
                className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-[24px] disabled:opacity-30"
              >
                ›
              </button>
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                {mediaItems.map((_: any, index: number) => (
                  <span key={index} className={`h-1.5 w-1.5 rounded-full ${index === mediaIndex ? 'bg-white' : 'bg-white/40'}`} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex w-[360px] shrink-0 flex-col border-l border-[#2a2a2a]">
          <div className="flex items-center gap-3 border-b border-[#2a2a2a] px-4 py-3">
            <button onClick={() => navigate(`/profile/${getName(author)}`)} className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[13px] font-bold">
                {authorAvatar ? <img src={authorAvatar} alt={getName(author)} className="h-full w-full object-cover" /> : getName(author).charAt(0).toUpperCase()}
              </div>
              <span className="text-[14px] font-semibold">{getName(author)}</span>
            </button>
            <div className="relative ml-auto">
              <button onClick={() => setOptionsOpen(prev => !prev)} className="rounded-full p-1 hover:bg-[#262626]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" /></svg>
              </button>
              {optionsOpen && (
                <div className="absolute right-0 top-8 z-20 w-[180px] overflow-hidden rounded-lg bg-[#262626] text-[14px] shadow-xl">
                  <button onClick={copyPostLink} className="block w-full px-4 py-3 text-left hover:bg-[#333]">Copy link</button>
                  <button onClick={() => { setOptionsOpen(false); navigate(`/p/${post._id}`) }} className="block w-full px-4 py-3 text-left hover:bg-[#333]">Go to post</button>
                  <button onClick={hidePost} className="block w-full px-4 py-3 text-left hover:bg-[#333]">Hide</button>
                  <button onClick={() => { setOptionsOpen(false); showToast('Reported') }} className="block w-full px-4 py-3 text-left text-red-400 hover:bg-[#333]">Report</button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            {post.caption && (
              <p className="mb-4 text-[14px]"><span className="font-semibold">{getName(author)}</span> {renderText(post.caption)}</p>
            )}
            {(post.comments || []).map((comment: any, index: number) => {
              const commentAuthor = getCommentAuthor(comment)
              const name = getName(commentAuthor) || comment.username || 'user'
              const avatar = getFileUrl(commentAuthor.avatar)
              return (
                <div key={comment._id || index} className="mb-4 flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[11px] font-bold">
                    {avatar ? <img src={avatar} alt={name} className="h-full w-full object-cover" /> : name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px]"><span className="font-semibold">{name}</span> {renderText(comment.text || comment.comment || comment.body)}</p>
                    <div className="mt-1 flex gap-4 text-[12px] font-semibold text-[#a8a8a8]">
                      <button onClick={() => { setReplyTo(comment); setCommentText('') }}>Reply</button>
                      <button onClick={() => handleCommentLike(comment)} className={likedCommentIds.includes(String(comment._id)) ? 'text-[#ed4956]' : ''}>
                        {likedCommentIds.includes(String(comment._id)) ? 'Liked' : 'Like'}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="border-t border-[#2a2a2a] px-4 py-3">
            <div className="mb-3 flex items-center gap-4">
              <button onClick={handleLike}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill={liked ? '#ed4956' : 'none'} stroke={liked ? '#ed4956' : 'white'} strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" /></svg>
              </button>
              <img src="/imgs/cament.png" alt="comment" className="h-[24px] w-[24px]" />
              <button onClick={() => setShareOpen(true)}>
                <img src="/imgs/send.png" alt="send" className="h-[24px] w-[26px]" />
              </button>
              <button onClick={handleSave} className="ml-auto">
                <svg width="27" height="27" viewBox="0 0 24 24" fill={saved ? 'white' : 'none'} stroke="white" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
              </button>
            </div>
            <button onClick={() => setLikesOpen(true)} className="mb-3 text-left text-[14px] font-semibold hover:opacity-70">{likesCount} {likesCount === 1 ? 'like' : 'likes'}</button>
            <div className="flex items-center gap-3 border-t border-[#2a2a2a] pt-3">
              {replyTo && (
                <button onClick={() => setReplyTo(null)} className="shrink-0 rounded-full bg-[#262626] px-3 py-1 text-[12px] text-[#a8a8a8]">
                  @{getName(getCommentAuthor(replyTo))} x
                </button>
              )}
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddComment() }}
                placeholder="Add a comment..."
                className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder-[#a8a8a8]"
              />
              <button onClick={handleAddComment} disabled={!commentText.trim()} className="text-[14px] font-semibold text-[#0095f6] disabled:opacity-40">Post</button>
            </div>
          </div>
        </div>
      </div>

      {likesOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70" onClick={() => setLikesOpen(false)}>
          <div className="w-[390px] overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#2a2a2a] px-4 py-3 text-center text-[16px] font-semibold">Likes</div>
            <div className="max-h-[360px] overflow-y-auto p-3">
              {(post.likes || []).filter((like: any) => typeof like !== 'string').length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#a8a8a8]">Like bosgan userlar backenddan nom bilan kelmagan.</p>
              ) : (
                (post.likes || []).filter((like: any) => typeof like !== 'string').map((like: any, index: number) => {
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

      {shareOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70" onClick={() => setShareOpen(false)}>
          <div className="w-[430px] overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#2a2a2a] px-4 py-3 text-center text-[16px] font-semibold">Share</div>
            <div className="border-b border-[#2a2a2a] px-4 py-3">
              <input value={shareQuery} onChange={(e) => setShareQuery(e.target.value)} placeholder="Search" className="w-full rounded-lg bg-[#262626] px-4 py-2 text-[14px] outline-none placeholder-[#a8a8a8]" />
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
