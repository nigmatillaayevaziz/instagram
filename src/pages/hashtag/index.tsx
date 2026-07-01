import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { postApi } from '@/entities/post'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'

const getFileUrl = (url?: string) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `${BASE_URL}${url}`
}

const getFirstMedia = (post: any) => Array.isArray(post?.media) ? post.media[0] : post?.media

export default function HashtagPage() {
  const { tag = '' } = useParams<{ tag: string }>()
  const navigate = useNavigate()
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const cleanTag = decodeURIComponent(tag).replace('#', '')

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      try {
        const res: any = await postApi.getExplore(1, 100)
        const data = res?.data || res
        const list = Array.isArray(data) ? data : data?.posts || data?.data || []
        setPosts(list.filter((post: any) => String(post.caption || '').toLowerCase().includes(`#${cleanTag.toLowerCase()}`)))
      } catch {
        setPosts([])
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [cleanTag])

  return (
    <div className="min-h-screen bg-[#0d0f12] px-8 py-8 text-white">
      <div className="mx-auto max-w-[935px]">
        <div className="mb-8">
          <h1 className="text-[30px] font-bold">#{cleanTag}</h1>
          <p className="mt-1 text-[14px] text-[#a8a8a8]">{posts.length} posts</p>
        </div>
        {loading ? (
          <div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
        ) : posts.length === 0 ? (
          <p className="py-20 text-center text-[14px] text-[#a8a8a8]">Bu hashtag bo'yicha postlar topilmadi.</p>
        ) : (
          <div className="grid grid-cols-3 gap-[3px]">
            {posts.map((post) => {
              const media = getFirstMedia(post)
              const mediaUrl = getFileUrl(media?.url)
              return (
                <button key={post._id} onClick={() => navigate(`/p/${post._id}`)} className="relative aspect-square overflow-hidden bg-[#262626]">
                  {media?.type === 'video' ? (
                    <video src={mediaUrl} className="h-full w-full object-cover" muted playsInline />
                  ) : (
                    <img src={mediaUrl} alt="post" className="h-full w-full object-cover" />
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
