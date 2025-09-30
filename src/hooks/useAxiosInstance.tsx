import { authConfig } from '@/config'
import axios from 'axios'
import { useRouter } from 'next/navigation' // เปลี่ยนจาก 'next/router'
import { useEffect, useState } from 'react'

const baseUrl = process.env.NEXT_PUBLIC_API_URL
const tokenKey = authConfig.storageTokenKeyName
const userDataKey = authConfig.userKeyName

const useAxiosInstance = () => {
  const [token, setToken] = useState<string | null>(null)
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false) // เปลี่ยนจาก isRouterReady

  useEffect(() => {
    setIsMounted(true) // เปลี่ยนจาก router.isReady check
    
    // Only access localStorage on client side
    if (typeof window !== 'undefined') {
      setToken(window.localStorage.getItem(tokenKey))
    }
  }, []) // ลบ router.isReady dependency

  const axiosInstance = axios.create({
    baseURL: baseUrl,
    headers: {
      Authorization: token ? `Bearer ${token}` : undefined
    }
  })

  axiosInstance.interceptors.request.use(async req => {
    // Update token from localStorage on each request
    if (typeof window !== 'undefined') {
      const currentToken = window.localStorage.getItem(tokenKey)
      if (currentToken) {
        req.headers.Authorization = `Bearer ${currentToken}`
      }
    }
    return req
  })

  axiosInstance.interceptors.response.use(
    async res => {
      return res
    },
    err => {
      if (err.response?.status === 401) {
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(tokenKey)
          window.localStorage.removeItem(userDataKey)
        }

        // ใช้ router.push แทน router.reload สำหรับ App Router
        if (isMounted && typeof window !== 'undefined') {
          setTimeout(() => {
            router.push('/login') // redirect ไปหน้า login
          }, 2000)
        } else if (typeof window !== 'undefined') {
          // Fallback to window.location if router is not available
          setTimeout(() => {
            window.location.href = '/login'
          }, 2000)
        }
      }
      return Promise.reject(err)
    }
  )

  return axiosInstance
}

export default useAxiosInstance