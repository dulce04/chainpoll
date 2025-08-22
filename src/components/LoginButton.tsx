'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { User } from '@/types'

// 카카오 API 타입 정의
interface KakaoAuthObj {
  access_token: string
  expires_in: number
  refresh_token: string
  refresh_token_expires_in: number
  scope: string
}

interface KakaoUserResponse {
  id: number
  properties: {
    nickname: string
    profile_image?: string
    thumbnail_image?: string
  }
  kakao_account?: {
    email?: string
  }
}

declare global {
  interface Window {
    Kakao: {
      isInitialized: () => boolean
      init: (key: string) => void
      Auth: {
        login: (options: {
          success: (authObj: KakaoAuthObj) => void
          fail: (err: Error) => void
        }) => void
      }
      API: {
        request: (options: {
          url: string
          success: (res: KakaoUserResponse) => void
          fail: (error: Error) => void
        }) => void
      }
    }
  }
}

interface LoginButtonProps {
  onLogin: (user: User) => void
}

export function LoginButton({ onLogin }: LoginButtonProps) {
  const { t } = useTranslation()

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.Kakao?.isInitialized()) {
      window.Kakao?.init('a611b1f27eaafdc9eb729981ee7fa56a')
    }
  }, [])

  const handleKakaoLogin = () => {
    if (typeof window !== 'undefined' && window.Kakao) {
      window.Kakao.Auth.login({
        success: function(authObj: KakaoAuthObj) {
          window.Kakao.API.request({
            url: '/v2/user/me',
            success: function(res: KakaoUserResponse) {
               const user: User = {
                 id: res.id.toString(),
                 nickname: res.properties?.nickname || `사용자${res.id}`,
                 profileImage: res.properties?.profile_image || 'https://via.placeholder.com/100',
                 email: res.kakao_account?.email || undefined
               }
               
               onLogin(user)
             },
            fail: function(error: Error) {
              console.error('사용자 정보 가져오기 실패:', error)
            }
          })
        },
        fail: function(err: Error) {
          console.error('카카오 로그인 실패:', err)
        }
      })
    } else {
      // 개발용 모의 로그인
      const mockUser: User = {
        id: 'mock_user_123',
        nickname: '테스트 사용자',
        profileImage: 'https://via.placeholder.com/100',
        email: 'test@example.com'
      }
      onLogin(mockUser)
    }
  }

  return (
    <button
      onClick={handleKakaoLogin}
      className="w-full max-w-sm mx-auto px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold rounded-xl border-2 border-yellow-300 shadow-lg cursor-pointer"
    >
      <div className="flex items-center justify-center space-x-3">
        <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
          <span className="text-yellow-400 font-bold text-sm">K</span>
        </div>
        <span className="text-base">카카오톡으로 로그인</span>
      </div>
    </button>
  )
}
