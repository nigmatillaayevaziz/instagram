import { api } from '@/shared/api/instance'

const LOCAL_CONVERSATIONS_KEY = 'instagram_local_shared_conversations'
const LOCAL_MESSAGES_KEY = 'instagram_local_shared_messages'

const readJson = (key: string, fallback: any) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const writeJson = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const getCurrentUser = () => {
  try {
    const value = localStorage.getItem('user_data')
    return value ? JSON.parse(value) : {}
  } catch {
    return {}
  }
}

export const localMessageStore = {
  getConversations: () => readJson(LOCAL_CONVERSATIONS_KEY, []),
  getMessages: (conversationId: string) => readJson(LOCAL_MESSAGES_KEY, {})[conversationId] || [],
  saveSharedMessage: (recipient: any, payload: any, conversationId?: string) => {
    const currentUser = getCurrentUser()
    const recipientId = String(recipient?._id || recipient?.id || payload.userId || '')
    const id = String(conversationId || `local-${recipientId}`)
    const message = {
      _id: `local-msg-${Date.now()}`,
      text: payload.text || payload.caption || 'Shared a post',
      sender: currentUser,
      isRead: false,
      createdAt: new Date().toISOString(),
      media: payload.mediaUrl ? {
        url: payload.mediaUrl,
        type: payload.mediaType || 'image',
        postId: payload.postId,
      } : undefined,
      mediaUrl: payload.mediaUrl,
      mediaType: payload.mediaType,
      postId: payload.postId,
      storyId: payload.storyId,
    }
    const conversation = {
      _id: id,
      id,
      participants: [currentUser, recipient].filter(Boolean),
      lastMessage: message,
      updatedAt: message.createdAt,
      isLocal: true,
    }

    const conversations = localMessageStore.getConversations()
    writeJson(LOCAL_CONVERSATIONS_KEY, [
      conversation,
      ...conversations.filter((item: any) => String(item._id || item.id) !== id),
    ])

    const messagesMap = readJson(LOCAL_MESSAGES_KEY, {})
    writeJson(LOCAL_MESSAGES_KEY, {
      ...messagesMap,
      [id]: [...(messagesMap[id] || []), message],
    })

    window.dispatchEvent(new CustomEvent('instagram:shared-message', {
      detail: { conversation, message },
    }))

    return { conversation, message }
  },
}

export const messageApi = {
  getConversations: () =>
    api.get('/messages/conversations'),

  openConversation: async (userId: string) => {
    try {
      return await api.post('/messages/conversations', { participantId: userId })
    } catch {
      return api.post('/messages/conversations', { userId })
    }
  },

  getUnreadCount: () =>
    api.get('/messages/unread/count'),

  getMessages: (conversationId: string) =>
    api.get(`/messages/${conversationId}`),

  sendMessage: (conversationId: string, text: string) =>
    api.post(`/messages/${conversationId}`, { text }),

  sendSharedMedia: async (userId: string, payload: {
    text?: string
    postId?: string
    storyId?: string
    mediaUrl?: string
    mediaType?: 'image' | 'video' | 'audio'
    caption?: string
    recipient?: any
  }) => {
    const body = {
      text: payload.text || payload.caption || 'Shared a post',
      media: payload.mediaUrl ? {
        url: payload.mediaUrl,
        type: payload.mediaType || 'image',
        postId: payload.postId,
        storyId: payload.storyId,
      } : undefined,
      mediaUrl: payload.mediaUrl,
      mediaType: payload.mediaType,
      postId: payload.postId,
      storyId: payload.storyId,
    }

    let conversationId = `local-${userId}`

    try {
      const opened: any = await messageApi.openConversation(userId)
      const conversation = opened?.conversation || opened?.data || opened
      conversationId = String(conversation?._id || conversation?.id || conversationId)
    } catch {
      conversationId = `local-${userId}`
    }

    const localSaved = localMessageStore.saveSharedMessage(
      payload.recipient || { _id: userId, username: 'user' },
      { ...payload, ...body, userId },
      conversationId
    )

    try {
      const response = await api.post(`/messages/${conversationId}`, body)
      return response || localSaved
    } catch {
      try {
        return await api.post(`/messages/${conversationId}`, {
          text: `${body.text}${payload.postId ? ` ${window.location.origin}/p/${payload.postId}` : ''}`,
        })
      } catch {
        return localSaved
      }
    }
  },

  sendVoiceMessage: async (conversationId: string, file: Blob, recipient?: any) => {
    const audioUrl = URL.createObjectURL(file)
    const localSaved = localMessageStore.saveSharedMessage(recipient || { _id: conversationId, username: 'user' }, {
      text: 'Voice message',
      mediaUrl: audioUrl,
      mediaType: 'audio',
    }, conversationId)

    try {
      const formData = new FormData()
      formData.append('media', file, `voice-${Date.now()}.webm`)
      formData.append('text', 'Voice message')
      formData.append('mediaType', 'audio')
      return await api.post(`/messages/${conversationId}`, formData)
    } catch {
      return localSaved
    }
  },
}
