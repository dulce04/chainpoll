'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LoginButton } from '@/components/LoginButton'
import { PollList } from '@/components/PollList'
import { LanguageToggle } from '@/components/LanguageToggle'
import { User } from '@/types'

export default function HomePage() {
  const { t } = useTranslation()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  const handleLogin = (userData: User) => {
    setUser(userData)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="glass-effect border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center hover-lift">
                <span className="text-white font-bold text-sm">CP</span>
              </div>
              <h1 className="text-2xl font-bold gradient-text">
                ChainPoll Lite
              </h1>
            </div>
            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        {!isLoggedIn ? (
          <div className="text-center w-full">
            {/* Hero Section */}
            <div className="mb-12">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-8 flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                ChainPoll <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Lite</span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                블록체인 기반의 투명하고 안전한 투표·설문 플랫폼
              </p>
            </div>
            
            {/* Login Section */}
            <LoginButton onLogin={handleLogin} />
          </div>
        ) : (
          <div className="space-y-8 w-full">
            {/* User Welcome Section */}
            <div className="glass-effect rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      {user?.nickname?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {t('welcomeUser', { name: user?.nickname })}
                    </h2>
                    <p className="text-gray-600">투표에 참여하고 의견을 나누어보세요</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn-danger cursor-pointer"
                >
                  {t('logout')}
                </button>
              </div>
            </div>

            {/* Polls Section */}
            {user && <PollList user={user} />}
          </div>
        )}
      </main>
    </div>
  )
}
