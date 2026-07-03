import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { notificationApi } from '@/entities/notification'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'

const getFileUrl = (url?: string) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `${BASE_URL}${url}`
}

const getArray = (data: any) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.notifications)) return data.notifications
  return []
}

const getCount = (data: any) =>
  Number(data?.count ?? data?.unreadCount ?? data?.data?.count ?? data?.data?.unreadCount ?? data ?? 0)

const getActor = (item: any) =>
  item.actor || item.from || item.sender || item.user || item.author || {}

const getTargetImage = (item: any) =>
  item.post?.media?.[0]?.url ||
  item.post?.image ||
  item.story?.media?.url ||
  item.target?.media?.url ||
  item.media?.url ||
  ''

const getTargetPath = (item: any) => {
  const postId = item.post?._id || item.post?.id || item.postId || item.targetPost || item.target?.postId
  const actor = getActor(item)
  const username = actor.username || item.username || item.user?.username

  if (postId) return `/p/${postId}`
  if (username) return `/profile/${username}`
  return ''
}

const getType = (item: any) => String(item.type || item.action || item.kind || '').toLowerCase()

const getMessage = (item: any) => {
  const actor = getActor(item)
  const username = actor.username || item.username || 'Someone'
  const type = getType(item)
  const raw = item.message || item.text || item.title

  if (raw) return raw
  if (type.includes('follow_request')) return `${username} requested to follow you.`
  if (type.includes('follow')) return `${username} started following you.`
  if (type.includes('comment')) return `${username} commented on your post.`
  if (type.includes('like') && (item.story || type.includes('story'))) return `${username} liked your story.`
  if (type.includes('like')) return `${username} liked your post.`
  return `${username} sent you a notification.`
}

const getTimeLabel = (dateValue?: string) => {
  if (!dateValue) return ''
  const date = new Date(dateValue)
  const diff = Date.now() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'now'
  if (minutes < 60) return `${minutes}m`
  if (hours < 24) return `${hours}h`
  if (days < 7) return `${days}d`
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

const isThisWeek = (item: any) => {
  const createdAt = item.createdAt || item.updatedAt
  if (!createdAt) return true
  const days = (Date.now() - new Date(createdAt).getTime()) / 86400000
  return days <= 7
}

export default function NotificationsPage() {
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState<any[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('all')

  const fetchNotifications = async () => {
    setLoading(true)
    try {
      const [itemsData, countData] = await Promise.all([
        notificationApi.getAll(),
        notificationApi.getUnreadCount().catch(() => 0),
      ])
      setNotifications(getArray(itemsData))
      setUnreadCount(getCount(countData))
    } catch (err) {
      console.error('Notifications yuklashda xatolik:', err)
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
    const timer = window.setInterval(fetchNotifications, 3500)
    const onFocus = () => fetchNotifications()
    window.addEventListener('focus', onFocus)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', onFocus)
    }
  }, [])

  const markRead = async () => {
    try {
      await notificationApi.markRead()
      setUnreadCount(0)
      setNotifications(prev => prev.map(item => ({ ...item, isRead: true, read: true })))
    } catch (err) {
      console.error('Notifications read xatolik:', err)
    }
  }

  const deleteNotification = async (id: string) => {
    setNotifications(prev => prev.filter(item => String(item._id || item.id) !== id))
    try {
      await notificationApi.delete(id)
    } catch (err) {
      console.error('Notification delete xatolik:', err)
      fetchNotifications()
    }
  }

  const filtered = useMemo(() => {
    return notifications.filter((item) => {
      const type = getType(item)
      if (activeFilter === 'all') return true
      if (activeFilter === 'people') return type.includes('follow')
      if (activeFilter === 'comments') return type.includes('comment') || type.includes('like')
      if (activeFilter === 'follows') return type.includes('follow')
      return true
    })
  }, [notifications, activeFilter])

  const thisWeek = filtered.filter(isThisWeek)
  const thisMonth = filtered.filter(item => !isThisWeek(item))
  const followRequest = filtered.find(item => getType(item).includes('follow_request'))

  const renderItem = (item: any) => {
    const id = String(item._id || item.id)
    const actor = getActor(item)
    const avatar = getFileUrl(actor.avatar || item.avatar)
    const image = getFileUrl(getTargetImage(item))
    const type = getType(item)
    const unread = item.isRead === false || item.read === false || item.isUnread
    const targetPath = getTargetPath(item)

    return (
      <div
        key={id}
        onClick={() => targetPath && navigate(targetPath)}
        className={`group flex items-center gap-3 py-3 ${targetPath ? 'cursor-pointer hover:bg-[#15171a]' : ''}`}
      >
        <div className="relative h-11 w-11 shrink-0 rounded-full bg-[#e8edf3] overflow-hidden flex items-center justify-center">
          {avatar ? (
            <img src={avatar} alt={actor.username || 'user'} className="h-full w-full object-cover" />
          ) : (
            <svg width="34" height="34" viewBox="0 0 24 24" fill="#8f98a3"><circle cx="12" cy="8" r="4" /><path d="M4 22c1.4-4.2 4.1-6 8-6s6.6 1.8 8 6" /></svg>
          )}
        </div>

        <div className="min-w-0 flex-1 text-[14px] leading-[18px]">
          <p className="text-white">
            <span className="font-semibold">{actor.username || item.username || ''}</span>
            {actor.username ? ' ' : ''}
            <span>{getMessage(item).replace(`${actor.username || item.username || ''} `, '')}</span>
            <span className="ml-1 text-[#a8a8a8]">{getTimeLabel(item.createdAt || item.updatedAt)}</span>
          </p>
        </div>

        {type.includes('follow_request') ? (
          <div className="flex gap-2">
            <button onClick={(e) => e.stopPropagation()} className="rounded-lg bg-[#4c5cff] px-5 py-2 text-[14px] font-semibold hover:bg-[#5d6cff] transition">Confirm</button>
            <button onClick={(e) => { e.stopPropagation(); deleteNotification(id) }} className="rounded-lg bg-[#262a2f] px-5 py-2 text-[14px] font-semibold hover:bg-[#363a40] transition">Delete</button>
          </div>
        ) : image ? (
          <img src={image} alt="post" className="h-11 w-11 shrink-0 rounded-md object-cover" />
        ) : type.includes('follow') ? (
          <button onClick={(e) => e.stopPropagation()} className="rounded-lg bg-[#262a2f] px-5 py-2 text-[14px] font-semibold hover:bg-[#363a40] transition">Following</button>
        ) : null}

        {unread && <span className="h-2.5 w-2.5 rounded-full bg-[#0095f6]" />}
        <button onClick={(e) => { e.stopPropagation(); deleteNotification(id) }} className="text-[#a8a8a8] opacity-0 group-hover:opacity-100 hover:text-white transition">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white px-8 py-8">
      <div className="mx-auto w-full max-w-[620px]">
        <div className="mb-7 flex items-center justify-between">
          <h1 className="text-[32px] font-bold">Notifications</h1>
          <button onClick={markRead} className="text-[13px] font-semibold text-[#0095f6] hover:text-white transition">
            Mark all read{unreadCount > 0 ? ` (${unreadCount})` : ''}
          </button>
        </div>

        <div className="mb-7 flex gap-3 overflow-x-auto pb-1">
          {[
            ['all', 'All'],
            ['people', 'People you follow'],
            ['comments', 'Comments'],
            ['follows', 'Follows'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-[14px] font-semibold transition ${
                activeFilter === key
                  ? 'border-[#262a2f] bg-[#262a2f] text-white'
                  : 'border-[#3a3f45] text-white hover:bg-[#1a1a1a]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-[18px] font-semibold">No notifications yet</p>
            <p className="mt-1 text-[14px] text-[#a8a8a8]">Likes, comments and follows will appear here.</p>
          </div>
        ) : (
          <>
            {followRequest && (
              <>
                <div className="flex items-center gap-3 py-2">
                  <div className="h-14 w-14 rounded-full bg-[#e8edf3] overflow-hidden flex items-center justify-center">
                    {getActor(followRequest).avatar ? (
                      <img src={getFileUrl(getActor(followRequest).avatar)} alt="avatar" className="h-full w-full object-cover" />
                    ) : (
                      <svg width="42" height="42" viewBox="0 0 24 24" fill="#8f98a3"><circle cx="12" cy="8" r="4" /><path d="M4 22c1.4-4.2 4.1-6 8-6s6.6 1.8 8 6" /></svg>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-bold">Follow request</p>
                    <p className="truncate text-[14px] text-[#a8a8a8]">{getActor(followRequest).username}</p>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0095f6]" />
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
                </div>
                <hr className="my-5 border-[#262626]" />
              </>
            )}

            {thisWeek.length > 0 && (
              <section>
                <h2 className="mb-4 text-[20px] font-bold">This week</h2>
                {thisWeek.map(renderItem)}
              </section>
            )}

            {thisMonth.length > 0 && (
              <section className="mt-6 border-t border-[#262626] pt-6">
                <h2 className="mb-4 text-[20px] font-bold">This month</h2>
                {thisMonth.map(renderItem)}
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}
