'use client'

import React, { useState, useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Poll, User } from '@/types'

interface PollCardProps {
  poll: Poll
  user: User
  onVote: (pollId: string, optionId: string) => void
}

export const PollCard = React.memo(({ poll, user, onVote }: PollCardProps) => {
  const { t } = useTranslation()
  const [selectedOption, setSelectedOption] = useState<string>('')
  const [isVoting, setIsVoting] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const hasVoted = useMemo(() => poll.userVotes[user.id], [poll.userVotes, user.id])
  const totalVotes = useMemo(() => poll.totalVotes, [poll.totalVotes])

  const handleVote = useCallback(async () => {
    if (!selectedOption || hasVoted) return

    setIsVoting(true)
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    onVote(poll.id, selectedOption)
    setIsVoting(false)
    setShowResults(true)
  }, [selectedOption, hasVoted, onVote, poll.id])

  const getVotePercentage = useCallback((votes: number) => {
    if (totalVotes === 0) return 0
    return Math.round((votes / totalVotes) * 100)
  }, [totalVotes])

  const getOptionVotes = useCallback((optionId: string) => {
    return poll.userVotes[user.id] === optionId ? 1 : 0
  }, [poll.userVotes, user.id])

  const handleOptionClick = useCallback((optionId: string) => {
    if (!hasVoted) {
      setSelectedOption(optionId)
    }
  }, [hasVoted])

  const toggleResults = useCallback(() => {
    setShowResults(prev => !prev)
  }, [])

  return (
    <div className="card relative overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-3 break-words">{poll.question}</h3>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
                <span className="whitespace-nowrap">{t('block')} #{poll.id.slice(-8)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="whitespace-nowrap">{new Date(poll.createdAt).toLocaleDateString('ko-KR')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="whitespace-nowrap">{totalVotes}{t('participants')}</span>
              </div>
            </div>
          </div>
          
          {/* Blockchain Status */}
          <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex-shrink-0 ml-4">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>{t('verified')}</span>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6 flex-1">
          {poll.options.map((option) => {
            const isSelected = selectedOption === option.id
            const isVoted = hasVoted === option.id
            const percentage = getVotePercentage(option.votes)
            const userVote = getOptionVotes(option.id)
            
            return (
              <div
                key={option.id}
                className={`relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                  isSelected && !hasVoted
                    ? 'border-blue-500 bg-blue-50'
                    : isVoted
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200'
                }`}
                onClick={() => handleOptionClick(option.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isSelected && !hasVoted
                      ? 'border-blue-500 bg-blue-500 text-white'
                      : isVoted
                      ? 'border-green-500 bg-green-500 text-white'
                      : 'border-gray-300'
                  }`}>
                    {isSelected && !hasVoted && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                    {isVoted && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <span className="font-medium text-gray-900 break-words">{option.text}</span>
                    {showResults && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                          <span>{option.votes}{t('votes')}</span>
                          <span>{percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Hidden radio input for form submission */}
                  <input
                    type="radio"
                    name={`poll-${poll.id}`}
                    value={option.id}
                    checked={isSelected}
                    onChange={() => {}} // Controlled by onClick
                    className="sr-only"
                  />
                </div>
                
                {/* User's Vote Indicator */}
                {userVote > 0 && (
                  <div className="absolute top-2 right-2">
                    <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      {t('myChoice')}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-auto">
          {!hasVoted ? (
            <button
              onClick={handleVote}
              disabled={!selectedOption || isVoting}
              className="btn-primary flex-1 relative overflow-hidden cursor-pointer"
            >
              {isVoting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{t('voting')}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{t('vote')}</span>
                </div>
              )}
            </button>
          ) : (
            <button
              onClick={toggleResults}
              className="btn-secondary flex-1 cursor-pointer"
            >
              {showResults ? t('hideResults') : t('viewResults')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
})

PollCard.displayName = 'PollCard'
