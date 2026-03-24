import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null)
  const [latestMessages, setLatestMessages] = useState([])
  const [message, setMessage] = useState('')


  useEffect(() => {

    const socket = new WebSocket('ws://localhost:8080')
    socket.onopen = () => {
      console.log('Connected')
      setSocket(socket)

    }

    socket.onmessage = (message) => {
      console.log('Received message', message.data)
      setLatestMessages(message.data)
    }

    return () => {
      socket.close()
    }

    
  }, [])

  if(!socket){
    return <div>
      Conecting to socket server ...
    </div>
  }

  return (
    <>
    <input
      onChange = {(e) => {
        setMessage(e.target.value)
      }}
    ></input>
    <button onClick={() => {
      socket.send(message)
    }}> 
      Send
    </button>
     {latestMessages}
    </>
  )
}

export default App
