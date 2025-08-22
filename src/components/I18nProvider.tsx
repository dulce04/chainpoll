'use client'

import { useEffect } from 'react'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  ko: {
    translation: {
      welcome: 'ChainPoll Lite에 오신 것을 환영합니다!',
      description: '카카오톡 로그인으로 간편하게 투표에 참여하세요.',
      welcomeUser: '안녕하세요, {{name}}님!',
      logout: '로그아웃',
      // PollCard translations
      block: '블록',
      participants: '명 참여',
      verified: '검증됨',
      votes: '표',
      myChoice: '내 선택',
      voting: '투표 중...',
      vote: '투표하기',
      viewResults: '결과 보기',
      hideResults: '결과 숨기기',
      // PollList translations
      blockchainVoting: '블록체인 투표',
      blockchainDescription: '투명하고 안전한 블록체인 기반 투표 시스템',
      newPoll: '새 투표 생성',
      totalVotes: '총 투표 수',
      activePolls: '활성 투표',
      participantCount: '참여자 수',
      blockHeight: '블록 높이',
      // CreatePollModal translations
      createNewPoll: '새 투표 생성',
      pollQuestion: '투표 질문',
      pollQuestionPlaceholder: '어떤 것에 대해 투표하시나요?',
      pollOptions: '투표 옵션',
      pollOptionsDescription: '투표 옵션 * (최소 {{min}}개, 최대 {{max}}개)',
      optionPlaceholder: '옵션 {{number}}',
      addOption: '옵션 추가',
      removeOption: '옵션 제거',
      blockchainVotingInfo: '블록체인 투표',
      blockchainDescriptionInfo: '이 투표는 블록체인에 기록되어 투명하고 안전하게 관리됩니다.',
      cancel: '취소',
      creating: '생성 중...',
      createPoll: '투표 생성',
      // Language translations
      korean: '한국어',
      english: 'English'
    }
  },
  en: {
    translation: {
      welcome: 'Welcome to ChainPoll Lite!',
      description: 'Login with KakaoTalk to participate in polls easily.',
      welcomeUser: 'Hello, {{name}}!',
      logout: 'Logout',
      // PollCard translations
      block: 'Block',
      participants: ' participants',
      verified: 'Verified',
      votes: ' votes',
      myChoice: 'My Choice',
      voting: 'Voting...',
      vote: 'Vote',
      viewResults: 'View Results',
      hideResults: 'Hide Results',
      // PollList translations
      blockchainVoting: 'Blockchain Voting',
      blockchainDescription: 'Transparent and secure blockchain-based voting system',
      newPoll: 'Create New Poll',
      totalVotes: 'Total Votes',
      activePolls: 'Active Polls',
      participantCount: 'Participants',
      blockHeight: 'Block Height',
      // CreatePollModal translations
      createNewPoll: 'Create New Poll',
      pollQuestion: 'Poll Question',
      pollQuestionPlaceholder: 'What would you like to vote on?',
      pollOptions: 'Poll Options',
      pollOptionsDescription: 'Poll options * (minimum {{min}}, maximum {{max}})',
      optionPlaceholder: 'Option {{number}}',
      addOption: 'Add Option',
      removeOption: 'Remove Option',
      blockchainVotingInfo: 'Blockchain Voting',
      blockchainDescriptionInfo: 'This poll is recorded on the blockchain and managed transparently and securely.',
      cancel: 'Cancel',
      creating: 'Creating...',
      createPoll: 'Create Poll',
      // Language translations
      korean: 'Korean',
      english: 'English'
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ko',
    fallbackLng: 'ko',
    interpolation: {
      escapeValue: false,
    },
  })

interface I18nProviderProps {
  children: React.ReactNode
}

export function I18nProvider({ children }: I18nProviderProps) {
  useEffect(() => {
    const savedLang = localStorage.getItem('language')
    if (savedLang && (savedLang === 'ko' || savedLang === 'en')) {
      i18n.changeLanguage(savedLang)
    }
  }, [])

  return <>{children}</>
}
