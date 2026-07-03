import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postApi } from '@/entities/post'
import { userApi } from '@/entities/user'
import { messageApi } from '@/entities/message'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'
const REEL_LIKES_KEY = 'instagram_reel_liked_ids'
const REEL_SAVED_KEY = 'instagram_reel_saved_ids'
const REEL_COMMENTS_KEY = 'instagram_reel_comments'

const getFileUrl = (url?: string) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `${BASE_URL}${url}`
}

const readStringList = (key: string) => {
  try {
    const value = localStorage.getItem(key)
    const parsed = value ? JSON.parse(value) : []
    return Array.isArray(parsed) ? parsed.map(String) : []
  } catch {
    return []
  }
}

const writeStringList = (key: string, value: string[]) => {
  localStorage.setItem(key, JSON.stringify(Array.from(new Set(value))))
}

const readCommentMap = (): Record<string, any[]> => {
  try {
    const value = localStorage.getItem(REEL_COMMENTS_KEY)
    const parsed = value ? JSON.parse(value) : {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

const writeCommentMap = (value: Record<string, any[]>) => {
  localStorage.setItem(REEL_COMMENTS_KEY, JSON.stringify(value))
}

interface ReelPost {
  _id: string
  author: { _id: string; username: string; fullName?: string; avatar?: string }
  caption?: string
  media: Array<{ url: string; type: 'image' | 'video' }>
  likes?: string[]
  likesCount?: number
  isLiked?: boolean
  isSaved?: boolean
  comments?: any[]
  commentsCount?: number
  createdAt?: string
}

export default function ReelsPage() {
  const navigate = useNavigate()
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [reels, setReels] = useState<ReelPost[]>([])
  const [loading, setLoading] = useState(true)
  const [likedIds, setLikedIds] = useState<string[]>([])
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [shareCounts, setShareCounts] = useState<Record<string, number>>({})
  const [commentPost, setCommentPost] = useState<ReelPost | null>(null)
  const [commentText, setCommentText] = useState('')
  const [commentLoading, setCommentLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [heartPostId, setHeartPostId] = useState('')
  const [muted, setMuted] = useState(true)
  const [reelProgress, setReelProgress] = useState<Record<string, number>>({})
  const [sharePost, setSharePost] = useState<ReelPost | null>(null)
  const [shareQuery, setShareQuery] = useState('')
  const [shareUsers, setShareUsers] = useState<any[]>([])

  const currentUserData = localStorage.getItem('user_data')
  const currentUser = currentUserData ? JSON.parse(currentUserData) : null
  const currentUserId = String(currentUser?._id || currentUser?.id || '')

  useEffect(() => {
    fetchReels()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement
          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.72 }
    )

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video)
    })

    return () => observer.disconnect()
  }, [reels])

  const fetchReels = async () => {
    setLoading(true)
    try {
      const data: any = await postApi.getExplore(1, 80)
      const posts: ReelPost[] = Array.isArray(data) ? data : data.posts || data.data || []
      const localLikedIds = readStringList(REEL_LIKES_KEY)
      const localSavedIds = readStringList(REEL_SAVED_KEY)
      const localComments = readCommentMap()
      const videoPosts = posts
        .filter((post) => post.media?.some((item) => item.type === 'video'))
        .map((post) => {
          const comments = post.comments || []
          const savedComments = localComments[post._id] || []
          const savedOnlyComments = savedComments.filter((comment) => !comments.some((item: any) => item._id === comment._id))
          const isLocallyLiked = localLikedIds.includes(post._id)

          return {
            ...post,
            comments: [...comments, ...savedOnlyComments],
            commentsCount: (post.commentsCount ?? comments.length) + savedOnlyComments.length,
            likesCount: isLocallyLiked && !post.isLiked
              ? (post.likesCount ?? post.likes?.length ?? 0) + 1
              : post.likesCount,
          }
        })

      setReels(videoPosts)
      setLikedIds(Array.from(new Set([
        ...videoPosts.filter((post) => post.isLiked).map((post) => post._id),
        ...localLikedIds,
      ])))
      setSavedIds(Array.from(new Set([
        ...videoPosts.filter((post) => post.isSaved).map((post) => post._id),
        ...localSavedIds,
      ])))
    } catch (err) {
      console.error('Reels yuklashda xatolik:', err)
      setReels([])
    } finally {
      setLoading(false)
    }
  }

  const getVideo = (post: ReelPost) => post.media?.find((item) => item.type === 'video')

  const formatCount = (count = 0) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
    if (count >= 1000) return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}K`
    return String(count)
  }

  const handleLike = async (post: ReelPost) => {
    const wasLiked = likedIds.includes(post._id)
    const nextLikedIds = wasLiked ? likedIds.filter(id => id !== post._id) : [...likedIds, post._id]
    setLikedIds(nextLikedIds)
    writeStringList(REEL_LIKES_KEY, nextLikedIds)
    setReels(prev => prev.map(item => item._id === post._id
      ? { ...item, likesCount: wasLiked ? Math.max(0, (item.likesCount || item.likes?.length || 0) - 1) : (item.likesCount || item.likes?.length || 0) + 1 }
      : item
    ))

    try {
      await postApi.like(post._id)
    } catch (err) {
      setLikedIds(prev => wasLiked ? [...prev, post._id] : prev.filter(id => id !== post._id))
      writeStringList(REEL_LIKES_KEY, wasLiked ? [...nextLikedIds, post._id] : nextLikedIds.filter(id => id !== post._id))
      setReels(prev => prev.map(item => item._id === post._id
        ? { ...item, likesCount: wasLiked ? (item.likesCount || item.likes?.length || 0) + 1 : Math.max(0, (item.likesCount || item.likes?.length || 0) - 1) }
        : item
      ))
      console.error('Reel like xatolik:', err)
    }
  }

  const handleDoubleLike = (post: ReelPost, isLiked: boolean) => {
    setHeartPostId(post._id)
    window.setTimeout(() => setHeartPostId(''), 900)
    if (!isLiked) handleLike(post)
  }

  const handleSave = async (post: ReelPost) => {
    const wasSaved = savedIds.includes(post._id)
    const nextSavedIds = wasSaved ? savedIds.filter(id => id !== post._id) : [...savedIds, post._id]
    setSavedIds(nextSavedIds)
    writeStringList(REEL_SAVED_KEY, nextSavedIds)

    try {
      await postApi.save(post._id)
    } catch (err) {
      setSavedIds(prev => wasSaved ? [...prev, post._id] : prev.filter(id => id !== post._id))
      writeStringList(REEL_SAVED_KEY, wasSaved ? [...nextSavedIds, post._id] : nextSavedIds.filter(id => id !== post._id))
      console.error('Reel save xatolik:', err)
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
  }, [sharePost, shareQuery])

  const handleShare = async (post: ReelPost) => {
    setSharePost(post)
    setShareQuery('')
  }

  const handleShareToUser = async (user: any) => {
    if (!sharePost) return
    const video = getVideo(sharePost)
    setSharePost(null)
    setShareQuery('')
    try {
      await messageApi.sendSharedMedia(String(user._id || user.id), {
        text: sharePost.caption || 'Shared a reel',
        postId: sharePost._id,
        mediaUrl: getFileUrl(video?.url),
        mediaType: 'video',
        caption: sharePost.caption,
        recipient: user,
      })
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
      setShareCounts(prev => ({ ...prev, [sharePost._id]: (prev[sharePost._id] || 0) + 1 }))
    } catch (err) {
      console.error('Reel share xatolik:', err)
    }
  }

  const handleNativeShare = async (post: ReelPost) => {
    const url = `${window.location.origin}/p/${post._id}`
    try {
      if (navigator.share) {
        await navigator.share({ title: post.author?.username, text: post.caption || 'Instagram reel', url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      }
      setShareCounts(prev => ({ ...prev, [post._id]: (prev[post._id] || 0) + 1 }))
    } catch {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    }
  }

  const handleAddComment = async () => {
    if (!commentPost || !commentText.trim()) return
    const text = commentText.trim()
    setCommentText('')
    setCommentLoading(true)

    const newComment = {
      _id: `temp-${Date.now()}`,
      text,
      createdAt: new Date().toISOString(),
      author: {
        _id: currentUserId,
        username: currentUser?.username || 'you',
        avatar: currentUser?.avatar,
      },
    }
    const localComments = readCommentMap()
    writeCommentMap({
      ...localComments,
      [commentPost._id]: [...(localComments[commentPost._id] || []), newComment],
    })

    setCommentPost(prev => prev ? {
      ...prev,
      comments: [...(prev.comments || []), newComment],
      commentsCount: (prev.commentsCount || prev.comments?.length || 0) + 1,
    } : prev)
    setReels(prev => prev.map(item => item._id === commentPost._id
      ? { ...item, comments: [...(item.comments || []), newComment], commentsCount: (item.commentsCount || item.comments?.length || 0) + 1 }
      : item
    ))

    try {
      await postApi.addComment(commentPost._id, text)
    } catch (err) {
      console.error('Reel comment xatolik:', err)
    } finally {
      setCommentLoading(false)
    }
  }

  const scrollToReel = (direction: 1 | -1) => {
    const current = Math.round((document.querySelector('[data-reels-scroll]')?.scrollTop || 0) / window.innerHeight)
    const next = Math.min(Math.max(current + direction, 0), reels.length - 1)
    videoRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="relative h-screen overflow-hidden bg-[#0d0f12] text-white max-md:h-[calc(100dvh-64px)]">
      {copied && (
        <div className="fixed top-5 left-1/2 z-[80] -translate-x-1/2 rounded-lg bg-[#262626] px-4 py-2 text-[13px]">
          Link copied
        </div>
      )}

      {loading ? (
        <div className="flex h-full items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
        </div>
      ) : reels.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-[22px] font-bold">No reels yet</p>
          <p className="mt-2 text-[14px] text-[#a8a8a8]">Video posts from backend will appear here.</p>
        </div>
      ) : (
        <>
          <div data-reels-scroll className="h-full snap-y snap-mandatory overflow-y-auto overflow-x-hidden scroll-smooth">
            {reels.map((post, index) => {
              const video = getVideo(post)
              const isLiked = likedIds.includes(post._id)
              const isSaved = savedIds.includes(post._id)
              const likesCount = post.likesCount ?? post.likes?.length ?? 0
              const commentsCount = post.commentsCount ?? post.comments?.length ?? 0
              const repostCount = shareCounts[post._id] || 0

              return (
                <section key={post._id} className="relative flex h-screen snap-start items-center justify-center max-md:h-[calc(100dvh-64px)] max-md:justify-start">
                  <div className="relative h-[calc(100vh-36px)] max-h-[960px] w-[min(42vw,390px)] min-w-[310px] overflow-hidden rounded-md bg-black max-md:h-full max-md:w-full max-md:min-w-0 max-md:rounded-none">
                    {heartPostId === post._id && (
                      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 insta-heart-pop text-[105px] drop-shadow-2xl">❤️</div>
                    )}
                    <div className="absolute left-0 right-0 top-0 z-20 h-[3px] bg-white/20">
                      <div className="h-full bg-white transition-[width] duration-150" style={{ width: `${reelProgress[post._id] || 0}%` }} />
                    </div>
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el
                      }}
                      src={getFileUrl(video?.url)}
                      className="h-full w-full object-cover"
                      loop={false}
                      playsInline
                      muted={muted}
                      controls={false}
                      onEnded={() => scrollToReel(1)}
                      onTimeUpdate={(e) => {
                        const target = e.currentTarget
                        const progress = target.duration ? (target.currentTime / target.duration) * 100 : 0
                        setReelProgress(prev => ({ ...prev, [post._id]: Math.min(100, progress) }))
                      }}
                      onClick={(e) => {
                        const videoEl = e.currentTarget
                        if (videoEl.paused) videoEl.play().catch(() => {})
                        else videoEl.pause()
                      }}
                      onDoubleClick={() => {
                        handleDoubleLike(post, isLiked)
                      }}
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent px-6 pb-7 pt-24">
                      <button
                        onClick={() => navigate(`/profile/${post.author?.username}`)}
                        className="pointer-events-auto mb-4 flex items-center gap-3 hover:opacity-80 transition"
                      >
                        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[2px]">
                          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black">
                            {post.author?.avatar ? (
                              <img src={getFileUrl(post.author.avatar)} alt={post.author.username} className="h-full w-full object-cover" />
                            ) : (
                              <span className="text-[13px] font-bold">{post.author?.username?.charAt(0).toUpperCase()}</span>
                            )}
                          </div>
                        </div>
                        <span className="text-[15px] font-bold">{post.author?.username}</span>
                        <span className="text-[15px] font-semibold text-[#6f7cff]">Follow</span>
                      </button>

                      {post.caption && (
                        <p className="line-clamp-2 max-w-[92%] text-[15px] leading-5">{post.caption}</p>
                      )}
                    </div>

                    <button onClick={() => setMuted(prev => !prev)} className="absolute bottom-5 right-5 rounded-full bg-black/40 p-2 hover:bg-black/60 transition">
                      {muted ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="m23 9-6 6" /><path d="m17 9 6 6" /></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
                      )}
                    </button>
                  </div>

                  <div className="ml-8 flex flex-col items-center gap-5 max-md:absolute max-md:right-3 max-md:bottom-[86px] max-md:ml-0 max-md:gap-4">
                    <button onClick={() => handleLike(post)} className="group flex flex-col items-center gap-1">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill={isLiked ? '#ed4956' : 'none'} stroke={isLiked ? '#ed4956' : 'white'} strokeWidth="1.9" className="transition group-hover:scale-110">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                      <span className="text-[13px]">{formatCount(likesCount)}</span>
                    </button>

                    <button onClick={() => setCommentPost(post)} className="group flex flex-col items-center gap-1">
                      <img src="/imgs/cament.png" alt="comment" className="h-[29px] w-[29px] object-contain transition group-hover:scale-110" />
                      <span className="text-[13px]">{formatCount(commentsCount)}</span>
                    </button>

                    <button onClick={() => setShareCounts(prev => ({ ...prev, [post._id]: (prev[post._id] || 0) + 1 }))} className="group flex flex-col items-center gap-1">
                      <img src="/imgs/oq.png" alt="repost" className="h-[31px] w-[28px] object-contain transition group-hover:scale-110" />
                      <span className="text-[13px]">{formatCount(repostCount)}</span>
                    </button>

                    <button onClick={() => handleShare(post)} className="group">
                      <img src="/imgs/send.png" alt="send" className="h-[29px] w-[31px] object-contain transition group-hover:scale-110" />
                    </button>

                    <button onClick={() => handleSave(post)} className="group">
                      <svg width="31" height="31" viewBox="0 0 24 24" fill={isSaved ? 'white' : 'none'} stroke="white" strokeWidth="1.9" className="transition group-hover:scale-110"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
                    </button>

                    <button className="group">
                      <svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.9" className="transition group-hover:scale-110"><circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" /></svg>
                    </button>

                    <button onClick={() => navigate(`/profile/${post.author?.username}`)} className="mt-2 h-9 w-9 overflow-hidden rounded-md bg-[#262626]">
                      {post.author?.avatar ? <img src={getFileUrl(post.author.avatar)} alt={post.author.username} className="h-full w-full object-cover" /> : null}
                    </button>
                  </div>
                </section>
              )
            })}
          </div>

          <div className="fixed right-10 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-7 max-md:hidden">
            <button onClick={() => scrollToReel(-1)} className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#262a2f] hover:bg-[#363a40] transition">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"><path d="m18 15-6-6-6 6" /></svg>
            </button>
            <button onClick={() => scrollToReel(1)} className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#262a2f] hover:bg-[#363a40] transition">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          </div>
        </>
      )}

      {commentPost && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70" onClick={() => setCommentPost(null)}>
          <div className="flex max-h-[82vh] w-[430px] flex-col overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#2a2a2a] px-4 py-4">
              <p className="text-[16px] font-semibold">Comments</p>
              <button onClick={() => setCommentPost(null)} className="hover:opacity-70">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {commentPost.caption && (
                <div className="mb-4 flex gap-3">
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#333]">
                    {commentPost.author?.avatar && <img src={getFileUrl(commentPost.author.avatar)} alt={commentPost.author.username} className="h-full w-full object-cover" />}
                  </div>
                  <p className="text-[14px]"><span className="font-semibold">{commentPost.author?.username}</span> {commentPost.caption}</p>
                </div>
              )}

              {(commentPost.comments || []).length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#a8a8a8]">No comments yet.</p>
              ) : (
                (commentPost.comments || []).map((comment: any, i: number) => (
                  <div key={comment._id || i} className="mb-4 flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#333]">
                      {comment.author?.avatar ? <img src={getFileUrl(comment.author.avatar)} alt={comment.author.username} className="h-full w-full object-cover" /> : <span className="text-[11px] font-bold">{comment.author?.username?.charAt(0).toUpperCase()}</span>}
                    </div>
                    <p className="text-[14px]"><span className="font-semibold">{comment.author?.username || 'user'}</span> {comment.text}</p>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-[#2a2a2a] px-4 py-3">
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !commentLoading) handleAddComment() }}
                placeholder="Add a comment..."
                className="flex-1 bg-transparent text-[14px] outline-none placeholder-[#a8a8a8]"
              />
              <button onClick={handleAddComment} disabled={!commentText.trim() || commentLoading} className="text-[14px] font-semibold text-[#0095f6] disabled:opacity-40">Post</button>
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
