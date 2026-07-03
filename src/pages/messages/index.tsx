import { useEffect, useMemo, useRef, useState } from 'react'
import { localMessageStore, messageApi } from '@/entities/message'
import { userApi } from '@/entities/user'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'

const getFileUrl = (url?: string) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http') || url.startsWith('blob:') || url.startsWith('data:')) return url
  return `${BASE_URL}${url}`
}

const getCurrentUser = () => {
  try {
    const data = localStorage.getItem('user_data')
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

const getArray = (data: any, key: string) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.[key])) return data[key]
  return []
}

const getMessageMedia = (message: any) => {
  const media = message?.media || {}
  const url = media?.url || message?.mediaUrl || message?.attachment?.url || ''
  if (!url) return null
  const type = media?.type || message?.mediaType || (String(url).match(/\.(mp4|webm|mov)$/i) ? 'video' : String(url).match(/\.(mp3|wav|ogg|m4a|webm)$/i) ? 'audio' : 'image')
  return { url: getFileUrl(url), type }
}

const isUserOnline = (user: any) => {
  if (!user) return false
  if (user.isOnline === true || user.online === true || user.status === 'online') return true
  const lastActive = user.lastActive || user.lastSeen || user.updatedAt
  if (!lastActive) return false
  const activeAt = new Date(lastActive).getTime()
  return Number.isFinite(activeAt) && Date.now() - activeAt < 5 * 60 * 1000
}

export default function MessagesPage() {
  const currentUser = useMemo(() => getCurrentUser(), [])
  const currentUserId = String(currentUser?._id || currentUser?.id || '')
  const [conversations, setConversations] = useState<any[]>([])
  const [hiddenConversationIds, setHiddenConversationIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('hidden_conversation_ids') || '[]')
    } catch {
      return []
    }
  })
  const [selectedConversation, setSelectedConversation] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [messageText, setMessageText] = useState('')
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [note, setNote] = useState(() => localStorage.getItem('direct_note') || '')
  const [editingNote, setEditingNote] = useState(false)
  const [typing, setTyping] = useState(false)
  const [recording, setRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<BlobPart[]>([])

  const visibleConversations = conversations.filter((item) => !hiddenConversationIds.includes(String(item._id || item.id)))

  const getOtherUser = (conversation: any) => {
    const participants = conversation?.participants || []
    return participants.find((user: any) => String(user?._id || user?.id) !== currentUserId) || participants[0] || {}
  }

  const getLastText = (conversation: any) => {
    const last = conversation?.lastMessage
    if (!last) return 'No messages yet'
    if (last.text) return `${String(last.sender?._id || last.sender) === currentUserId ? 'You: ' : ''}${last.text}`
    if (last.media) return `${String(last.sender?._id || last.sender) === currentUserId ? 'You sent' : 'Sent'} an attachment`
    return 'Message'
  }

  const fetchConversations = async () => {
    const localConversations = localMessageStore.getConversations()
    try {
      const data = await messageApi.getConversations()
      const backendConversations = getArray(data, 'conversations')
      const backendIds = new Set(backendConversations.map((item: any) => String(item._id || item.id)))
      setConversations([
        ...localConversations,
        ...backendConversations.filter((item: any) => !backendIds.has(String(item._id || item.id)) || !localConversations.some((local: any) => String(local._id || local.id) === String(item._id || item.id))),
      ])
    } catch (err) {
      console.error('Conversations yuklashda xatolik:', err)
      setConversations(localConversations)
    }
  }

  const fetchMessages = async (conversation: any, silent = false) => {
    const conversationId = conversation?._id || conversation?.id
    if (!conversationId) return
    if (!silent) setLoadingMessages(true)
    const localMessages = localMessageStore.getMessages(String(conversationId))
    try {
      const data = await messageApi.getMessages(String(conversationId))
      const backendMessages = getArray(data, 'messages')
      const backendIds = new Set(backendMessages.map((item: any) => String(item._id || item.id)))
      setMessages([
        ...backendMessages,
        ...localMessages.filter((item: any) => !backendIds.has(String(item._id || item.id))),
      ])
    } catch (err) {
      console.error('Messages yuklashda xatolik:', err)
      if (!silent) setMessages(localMessages)
    } finally {
      if (!silent) setLoadingMessages(false)
    }
  }

  useEffect(() => {
    fetchConversations()
    const timer = window.setInterval(fetchConversations, 2500)
    const onShared = () => fetchConversations()
    window.addEventListener('instagram:shared-message', onShared)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('instagram:shared-message', onShared)
    }
  }, [])

  useEffect(() => {
    if (!selectedConversation) return
    fetchMessages(selectedConversation)
    const timer = window.setInterval(() => fetchMessages(selectedConversation, true), 1500)
    const onShared = () => fetchMessages(selectedConversation, true)
    window.addEventListener('instagram:shared-message', onShared)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('instagram:shared-message', onShared)
    }
  }, [selectedConversation])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (!messageText.trim()) {
      setTyping(false)
      return
    }
    setTyping(true)
    const timer = window.setTimeout(() => setTyping(false), 1200)
    return () => window.clearTimeout(timer)
  }, [messageText])

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults([])
      return
    }
    const timer = window.setTimeout(async () => {
      try {
        const users = await userApi.search(search.trim())
        setSearchResults(users.filter((user: any) => String(user?._id || user?.id) !== currentUserId))
      } catch {
        setSearchResults([])
      }
    }, 300)
    return () => window.clearTimeout(timer)
  }, [search, currentUserId])

  const openConversationWithUser = async (user: any) => {
    try {
      const data: any = await messageApi.openConversation(String(user._id || user.id))
      const conversation = data?.conversation || data?.data || data
      setSelectedConversation(conversation)
      setSearch('')
      setSearchResults([])
      await fetchConversations()
    } catch (err) {
      console.error('Chat ochishda xatolik:', err)
    }
  }

  const sendMessage = async () => {
    const text = messageText.trim()
    const conversationId = selectedConversation?._id || selectedConversation?.id
    if (!text || !conversationId) return
    setMessageText('')
    const optimisticMessage = {
      _id: `temp-${Date.now()}`,
      text,
      sender: currentUser,
      isRead: false,
      createdAt: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, optimisticMessage])
    try {
      await messageApi.sendMessage(String(conversationId), text)
      await fetchMessages(selectedConversation, true)
      await fetchConversations()
    } catch (err) {
      console.error('Message yuborishda xatolik:', err)
    }
  }

  const toggleVoiceRecording = async () => {
    const conversationId = selectedConversation?._id || selectedConversation?.id
    if (!conversationId) return

    if (recording) {
      recorderRef.current?.stop()
      setRecording(false)
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      audioChunksRef.current = []
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data)
      }
      recorder.onstop = async () => {
        stream.getTracks().forEach(track => track.stop())
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const optimisticMessage = {
          _id: `voice-${Date.now()}`,
          text: 'Voice message',
          sender: currentUser,
          isRead: false,
          createdAt: new Date().toISOString(),
          media: { url: URL.createObjectURL(blob), type: 'audio' },
        }
        setMessages((prev) => [...prev, optimisticMessage])
        await messageApi.sendVoiceMessage(String(conversationId), blob, activeUser)
        await fetchMessages(selectedConversation, true)
        await fetchConversations()
      }
      recorderRef.current = recorder
      recorder.start()
      setRecording(true)
    } catch (err) {
      console.error('Voice yozishda xatolik:', err)
    }
  }

  const hideConversation = (conversationId: string) => {
    const next = [...hiddenConversationIds, conversationId]
    setHiddenConversationIds(next)
    localStorage.setItem('hidden_conversation_ids', JSON.stringify(next))
    if (String(selectedConversation?._id || selectedConversation?.id) === conversationId) {
      setSelectedConversation(null)
      setMessages([])
    }
  }

  const saveNote = () => {
    localStorage.setItem('direct_note', note.trim())
    setEditingNote(false)
  }

  const activeUser = selectedConversation ? getOtherUser(selectedConversation) : null
  const activeUserOnline = isUserOnline(activeUser)

  return (
    <div className="h-screen bg-[#0d0f12] text-white flex overflow-hidden max-md:h-[calc(100dvh-64px)] max-md:w-full">
      <section className={`w-[400px] border-r border-[#262626] pl-6 pr-6 pt-7 overflow-y-auto max-md:w-full max-md:border-r-0 max-md:px-5 max-md:pt-6 ${selectedConversation ? 'max-md:hidden' : ''}`}>
        <div className="flex items-center justify-between mb-5">
          <button className="flex items-center gap-2 text-[22px] font-bold">
            {currentUser?.username || 'Direct'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          <button className="hover:opacity-70 transition">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
          </button>
        </div>

        <div className="relative mb-6">
          <svg className="absolute left-5 top-1/2 -translate-y-1/2 text-[#a8a8a8]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full h-[44px] rounded-full bg-[#262a2f] pl-14 pr-5 text-[16px] text-white placeholder-[#a8a8a8] outline-none"
          />
          {searchResults.length > 0 && (
            <div className="absolute left-0 right-0 top-[68px] bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl overflow-hidden z-40">
              {searchResults.map((user: any) => (
                <button key={user._id || user.id} onClick={() => openConversationWithUser(user)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#2a2a2a] transition">
                  <div className="w-11 h-11 rounded-full bg-[#333] overflow-hidden flex items-center justify-center">
                    {user.avatar ? <img src={getFileUrl(user.avatar)} alt={user.username} className="w-full h-full object-cover" /> : <span className="font-bold">{user.username?.charAt(0).toUpperCase()}</span>}
                  </div>
                  <div className="text-left">
                    <p className="text-[14px] font-semibold">{user.username}</p>
                    <p className="text-[12px] text-[#a8a8a8]">{user.fullName}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-7 mb-7">
          <button onClick={() => setEditingNote(true)} className="w-[96px] flex flex-col items-center gap-2">
            <div className="relative pt-[30px]">
              <div className="absolute top-0 left-1/2 z-10 w-[92px] max-w-[92px] -translate-x-1/2 rounded-2xl bg-[#303238] px-2 py-1.5 text-[12px] text-[#d8d8d8] leading-4 shadow-sm">
                {note || "What's on your mind?"}
              </div>
              <div className="w-[65px] h-[65px] rounded-full bg-[#222] overflow-hidden flex items-center justify-center">
                {currentUser?.avatar ? <img src={getFileUrl(currentUser.avatar)} alt="me" className="w-full h-full object-cover" /> : <span className="text-[24px] font-bold">{currentUser?.username?.charAt(0).toUpperCase()}</span>}
              </div>
            </div>
            <span className="text-[14px] text-[#d8d8d8] font-sans">Your note</span>
          </button>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[16px] font-bold font-sans">Messages</h2>
          <button className="text-[14px] text-[#a8a8a8] font-semibold font-sans">Requests</button>
        </div>

        <div className="space-y-1">
          {visibleConversations.map((conversation) => {
            const user = getOtherUser(conversation)
            const id = String(conversation._id || conversation.id)
            const active = String(selectedConversation?._id || selectedConversation?.id) === id
            return (
              <div key={id} className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 cursor-pointer transition ${active ? 'bg-[#262626]' : 'hover:bg-[#1a1a1a]'}`} onClick={() => setSelectedConversation(conversation)}>
                <div className="relative w-[56px] h-[56px] shrink-0">
                  <div className="h-full w-full rounded-full bg-[#333] overflow-hidden flex items-center justify-center">
                    {user?.avatar ? <img src={getFileUrl(user.avatar)} alt={user.username} className="w-full h-full object-cover" /> : <span className="text-[18px] font-bold">{user?.username?.charAt(0).toUpperCase()}</span>}
                  </div>
                  {isUserOnline(user) && <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#0d0f12] bg-[#31d158]" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] truncate">{user?.username || 'User'}</p>
                  <p className="text-[14px] text-[#a8a8a8] truncate">{getLastText(conversation)}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); hideConversation(id) }} className="opacity-0 group-hover:opacity-100 text-[#a8a8a8] hover:text-white transition text-[13px]">
                  Delete
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <section className={`flex-1 flex flex-col bg-[#0d0f12] min-w-0 max-md:w-full ${selectedConversation ? '' : 'max-md:hidden'}`}>
        {!selectedConversation ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-[96px] h-[96px] rounded-full border-2 border-white flex items-center justify-center mb-6">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.4"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
            </div>
            <h2 className="text-[22px] mb-2">Your messages</h2>
            <p className="text-[14px] text-[#c7c7c7] mb-6">Send a message to start a chat.</p>
            <button onClick={() => document.querySelector<HTMLInputElement>('input[placeholder="Search"]')?.focus()} className="rounded-xl bg-[#4c5cff] px-5 py-2 text-[14px] font-semibold hover:bg-[#5d6cff] transition">
              Send message
            </button>
          </div>
        ) : (
          <>
            <div className="h-[74px] border-b border-[#262626] flex items-center justify-between px-6 max-md:px-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setSelectedConversation(null)} className="hidden max-md:flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#1a1a1a]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <div className="relative w-[44px] h-[44px]">
                  <div className="h-full w-full rounded-full bg-[#333] overflow-hidden flex items-center justify-center">
                    {activeUser?.avatar ? <img src={getFileUrl(activeUser.avatar)} alt={activeUser.username} className="w-full h-full object-cover" /> : <span className="text-[16px] font-bold">{activeUser?.username?.charAt(0).toUpperCase()}</span>}
                  </div>
                  {activeUserOnline && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#0d0f12] bg-[#31d158]" />}
                </div>
                <div>
                  <p className="text-[16px] font-bold">{activeUser?.username || 'User'}</p>
                  <p className="text-[12px] text-[#a8a8a8]">{typing ? 'typing...' : (activeUserOnline ? 'Active now' : (activeUser?.fullName || 'Offline'))}</p>
                </div>
              </div>
              <div className="flex items-center gap-5 max-md:gap-3">
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.16 8.81 19.79 19.79 0 0 1 .09.18 2 2 0 0 1 2.06-2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L6 5.67a16 16 0 0 0 6.33 6.33l1.24-1.24a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0 1 20 12.94Z" transform="translate(1 2)" /></svg>
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><rect x="3" y="5" width="15" height="14" rx="2" /><path d="m18 9 4-2v10l-4-2Z" /></svg>
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 max-md:px-4">
              {loadingMessages ? (
                <div className="h-full flex items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {messages.map((message) => {
                    const senderId = String(message.sender?._id || message.sender?.id || message.sender)
                    const mine = senderId === currentUserId
                    const media = getMessageMedia(message)
                    return (
                      <div key={message._id || message.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[58%] overflow-hidden rounded-[22px] text-[16px] max-md:max-w-[78%] ${mine ? 'bg-[#4c5cff]' : 'bg-[#262a2f]'}`}>
                          {media && (
                            <div className="bg-black">
                              {media.type === 'audio' ? (
                                <audio src={media.url} controls className="w-[260px] max-w-full px-3 py-2" />
                              ) : media.type === 'video' ? (
                                <video src={media.url} controls playsInline className="max-h-[260px] w-full object-cover" />
                              ) : (
                                <img src={media.url} alt="shared media" className="max-h-[260px] w-full object-cover" />
                              )}
                            </div>
                          )}
                          {(message.text || message.content) && (
                            <div className="px-4 py-2.5">
                              {message.text || message.content || ''}
                            </div>
                          )}
                          {mine && (
                            <div className="px-4 pb-2 text-right text-[12px] text-white/70">
                              {message.isRead ? 'Просмотрено' : 'Отправлено'}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            <div className="px-6 pb-6 max-md:px-4 max-md:pb-4">
              <div className="h-[52px] rounded-full border border-[#363636] flex items-center gap-3 px-5">
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01" /><path d="M15 9h.01" /></svg>
                <input
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') sendMessage() }}
                  placeholder="Message..."
                  className="flex-1 bg-transparent text-[16px] text-white placeholder-[#a8a8a8] outline-none"
                />
                <button
                  onClick={toggleVoiceRecording}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition ${recording ? 'bg-[#ed4956] text-white' : 'text-white hover:bg-[#1a1a1a]'}`}
                  title={recording ? 'Stop voice' : 'Voice message'}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <path d="M12 19v3" />
                  </svg>
                </button>
                <button onClick={sendMessage} disabled={!messageText.trim()} className="text-[16px] font-semibold text-[#4c8dff] disabled:hidden">Send</button>
              </div>
            </div>
          </>
        )}
      </section>

      {editingNote && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60" onClick={() => setEditingNote(false)}>
          <div className="w-[420px] rounded-2xl bg-[#1c1c1c] p-5" onClick={e => e.stopPropagation()}>
            <h2 className="text-[18px] font-bold mb-4">Your note</h2>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={60} className="w-full h-28 rounded-xl bg-[#262626] p-4 text-white outline-none resize-none" placeholder="What's on your mind?" />
            <div className="flex justify-end gap-3 mt-4">
              <button onClick={() => setEditingNote(false)} className="px-4 py-2 rounded-lg bg-[#262626]">Cancel</button>
              <button onClick={saveNote} className="px-4 py-2 rounded-lg bg-[#4c5cff] font-semibold">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
