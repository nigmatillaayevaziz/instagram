import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postApi } from '@/entities/post'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'

const getFileUrl = (url: any) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `${BASE_URL}${url}`
}

interface Post {
  _id: string
  author: { _id: string; username: string; fullName?: string; avatar?: string }
  caption: string
  media: Array<{ url: string; type: 'image' | 'video' }>
  likes: string[]
  likesCount: number
  isLiked: boolean
  isSaved: boolean
  comments: any[]
  commentsCount: number
  createdAt: string
}

export default function SavedPostsPage() {
  const navigate = useNavigate()
  const [savedPosts, setSavedPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchSavedPosts()
  }, [])

  const fetchSavedPosts = async () => {
    setLoading(true)
    try {
      const data: any = await postApi.getSaved()
      const postsArray: Post[] = Array.isArray(data) ? data : data.posts || []
      setSavedPosts(postsArray)
    } catch (err) {
      console.error('Saved posts yuklashda xatolik:', err)
      setSavedPosts([])
    } finally {
      setLoading(false)
    }
  }

  const handleUnsave = async (postId: string) => {
    try {
      await postApi.save(postId)
      const saved = localStorage.getItem('saved_posts_status')
      const savedMap = saved ? new Map(JSON.parse(saved)) : new Map()
      savedMap.delete(postId)
      localStorage.setItem('saved_posts_status', JSON.stringify(Array.from(savedMap.entries())))
      setSavedPosts(prev => prev.filter(p => p._id !== postId))
    } catch (err) {
      console.error('Unsave xatolik:', err)
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white">
      <div className="max-w-[935px] mx-auto px-4 py-10">
        <h1 className="text-[32px] font-bold mb-8">Saved Posts</h1>

        {loading && (
          <div className="flex justify-center py-10">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
          </div>
        )}

        {!loading && savedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center mb-4">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              </svg>
            </div>
            <p className="text-[16px] text-white mb-2">No saved posts</p>
            <p className="text-[14px] text-[#a8a8a8]">Posts you save will appear here</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {savedPosts.map((post) => (
              <div key={post._id} className="relative group">
                <div className="relative w-full aspect-square bg-black rounded-lg overflow-hidden cursor-pointer">
                  {post.media?.[0] && (
                    <>
                      {post.media[0].type === 'video' ? (
                        <video
                          src={getFileUrl(post.media[0].url)}
                          className="w-full h-full object-cover group-hover:opacity-75 transition"
                        />
                      ) : (
                        <img
                          src={getFileUrl(post.media[0].url)}
                          alt="post"
                          className="w-full h-full object-cover group-hover:opacity-75 transition"
                        />
                      )}
                    </>
                  )}

                  {/* Unsave button on hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                    <button
                      onClick={() => {
                        navigate(`/profile/${post.author?.username}`)
                      }}
                      className="bg-white text-black px-4 py-2 rounded-lg font-semibold text-[14px] hover:bg-gray-200 transition"
                    >
                      View Post
                    </button>
                    <button
                      onClick={() => handleUnsave(post._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold text-[14px] hover:bg-red-600 transition"
                    >
                      Unsave
                    </button>
                  </div>

                  {/* Post stats */}
                  <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-[12px]">
                    ♥️ {post.likesCount || 0}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
