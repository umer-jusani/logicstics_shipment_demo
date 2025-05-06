// chatContext.js
'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import ApiManager from '@/shared/hoc/useApiManager'

const ChatContext = createContext()

export const ChatProvider = ({ children, archived = false }) => {
  const router = useRouter()
  const { user } = useSelector((state) => state.appReducer)
  const [open, setOpen] = useState(false)
  const [chats, setChats] = useState([])
  const [groupChat, setGroupChat] = useState(null)
  const [lastMessageId, setLastMessageId] = useState(null)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingChat, setLoadingChat] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [search, setSearch] = useState('')
  const [hasMore, setHasMore] = useState(true)

  // useEffect(() => {
  //   document.body.style.overflow = 'hidden'
  //   return () => {
  //     document.body.style.overflow = 'auto'
  //   }
  // }, [])

  const chatsList = async () => {
    setLoading(true)
    try {
      if (!user?.id) return
      const { data } = await ApiManager({
        path: `chat?user_id=${user.id}&search=${search}`,
        method: 'get',
      })
      setChats(data?.response?.details || [])
    } catch (error) {
      console.error('Error fetching chats:', error)
    } finally {
      setLoading(false)
    }
  }

  const singleChat = async (id, scroll) => {
    if (!scroll && selectedId) {
      setLoadingChat(true)
    }
    try {
      const [chatData, messagesData] = await Promise.all([
        ApiManager({
          path: `/chat/${id}`,
          method: 'get',
        }),
        ApiManager({
          path: `/chat/messages?limit=10${
            lastMessageId ? `&last_message_id=${lastMessageId}` : ``
          }`,
          method: 'get',
          params: { chat_id: id },
        }),
      ])

      router.push(`/${user.role}/chats/?id=${id}`)
      setGroupChat(chatData.data?.response?.details)
      setLastMessageId(messagesData.data?.response?.extra?.nextCursor)
      // if (scroll) {
      setMessages((prev) =>
        scroll
          ? [...prev, ...messagesData.data?.response?.details]
          : messagesData.data?.response?.details
      )
      // } else {
      //   setMessages(messagesData.data?.response?.details || [])
      // }
      if (
        !messagesData.data?.response?.details?.length ||
        messagesData.data?.response?.details?.length < 10
      ) {
        setHasMore(false)
      }
      setSelectedId(id)
    } catch (error) {
      console.error('Error fetching chat:', error)
    } finally {
      setLoadingChat(false)
    }
  }

  useEffect(() => {
    chatsList()
  }, [search])

  const value = {
    archived,
    open,
    setOpen,
    chats,
    setChats,
    hasMore,
    groupChat,
    setGroupChat,
    setLastMessageId,
    setHasMore,
    messages,
    setMessages,
    lastMessageId,
    loading,
    singleChat,
    setSearch,
    loadingChat,
    selectedId,
    setSelectedId,
    user,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export const useChatContext = () => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider')
  }
  return context
}
