import React, { createContext, useReducer } from 'react'
import { SOCKET_ACTIONS, socketReducer } from './socketReducer'
import { io } from 'socket.io-client'

const SocketProvider = ({ children }) => {
  const [state, dispatch] = useReducer(socketReducer, {
    socket: null,
    connected: false,
  })

  const connectSocket = async () => {
    const connectSocket = io(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/real-time`,
      {
        auth: {
          access_token: localStorage?.getItem(
            process.env.NEXT_PUBLIC_ACCESS_TOKEN
          ),
          'ngrok-skip-browser-warning': true,
        },
        transports: ['websocket'],
        forceNew: true,
      }
    )
    dispatch({ type: SOCKET_ACTIONS.CONNECT, payload: connectSocket })
  }
  const disconnectSocket = () => {
    dispatch({ type: SOCKET_ACTIONS.DISCONNECT })
  }
  const resetSocket = () => {
    dispatch({ type: SOCKET_ACTIONS.RESET })
  }

  return (
    <SocketContext.Provider
      value={{ state, connectSocket, disconnectSocket, resetSocket }}
    >
      {children}
    </SocketContext.Provider>
  )
}

export default SocketProvider

export const SocketContext = createContext(null)
