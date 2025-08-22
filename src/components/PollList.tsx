'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Poll, User } from '@/types'
import { PollCard } from './PollCard'
import { CreatePollModal } from './CreatePollModal'
import { mockPolls, updatePollVotes, generateBlockHash } from '@/lib/mockData'

interface PollListProps {
  user: User
}

export function PollList({ user }: PollListProps) {
  const { t } = useTranslation()
  const [polls, setPolls] = useState<Poll[]>(mockPolls)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const handleVote = (pollId: string, optionId: string) => {
    setPolls(prevPolls => updatePollVotes(prevPolls, pollId, optionId, user.id))
  }

  const handleCreatePoll = (pollData: Omit<Poll, 'id' | 'createdAt' | 'totalVotes' | 'userVotes'>) => {
    const newPoll: Poll = {
      ...pollData,
      id: generateBlockHash(),
      createdAt: new Date().toISOString(),
      totalVotes: 0,
      userVotes: {}
    }
    
    setPolls(prevPolls => [newPoll, ...prevPolls])
  }

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('blockchainVoting')}</h2>
          <p className="text-gray-600">{t('blockchainDescription')}</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="btn-primary flex items-center justify-center space-x-2 cursor-pointer w-full lg:w-auto"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>{t('newPoll')}</span>
        </button>
      </div>

      {/* Blockchain Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">{t('totalVotes')}</p>
              <p className="text-3xl font-bold">{polls.reduce((sum, poll) => sum + poll.totalVotes, 0)}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">{t('activePolls')}</p>
              <p className="text-3xl font-bold">{polls.length}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">{t('participantCount')}</p>
              <p className="text-3xl font-bold">{new Set(polls.flatMap(poll => Object.keys(poll.userVotes))).size}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">{t('blockHeight')}</p>
              <p className="text-3xl font-bold">{polls.length + 1000}</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Polls Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 auto-rows-fr">
        {polls.map((poll) => (
          <PollCard
            key={poll.id}
            poll={poll}
            user={user}
            onVote={handleVote}
          />
        ))}
      </div>

      {/* Create Poll Modal */}
      <CreatePollModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreatePoll={handleCreatePoll}
        user={user}
      />
    </div>
  )
}
