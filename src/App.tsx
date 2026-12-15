import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ShoppingList from './ShoppingList.tsx'
import './App.css'
import Login from './Login.tsx'
import { useEffect, useState } from 'react'
import { getMe } from './api.ts'
import type { User } from './types.ts'

const queryClient = new QueryClient()

export default function App() {
  const [user, setUser] = useState(null as null | string);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMe().then(async user => {
      console.log(`user.id=${user.id}, user.username=${user.username}`)

      setUser(user.username)
    }).catch(() => {
      setUser(null)
    }).finally(() => {
      setLoading(false)
    })
  }, []);

  console.log(`loading=${loading}`)

  const loginSuccessHandler = (u: User) => {
    console.log(`>>>>> loginSuccessHandler: setUser(${u.username}) <<<<<`)
    setUser(u.username)
  }

  if (user == null) {
    return (
      <Login loginSuccessHandler={loginSuccessHandler} />
    )
  }
  return (
    <QueryClientProvider client={queryClient}>
      <ShoppingList />
    </QueryClientProvider>
  )
}
