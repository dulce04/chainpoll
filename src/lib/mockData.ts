import { Poll } from '@/types'

export const mockPolls: Poll[] = [
  {
    id: 'block_0x7f3a2b1c9d8e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9',
    question: '다음 중 가장 혁신적인 블록체인 기술은?',
    options: [
      { id: 'opt_1', text: 'Ethereum 2.0 (PoS)', votes: 156 },
      { id: 'opt_2', text: 'Solana (PoH)', votes: 89 },
      { id: 'opt_3', text: 'Polkadot (Parachain)', votes: 67 },
      { id: 'opt_4', text: 'Cardano (Ouroboros)', votes: 45 }
    ],
    totalVotes: 357,
    userVotes: {},
    createdAt: '2025-08-20T10:30:00Z',
    createdBy: 'user_1'
  },
  {
    id: 'block_0x9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8',
    question: '가장 선호하는 DeFi 프로토콜은?',
    options: [
      { id: 'opt_1', text: 'Uniswap (DEX)', votes: 234 },
      { id: 'opt_2', text: 'Aave (Lending)', votes: 178 },
      { id: 'opt_3', text: 'Compound (Yield)', votes: 123 },
      { id: 'opt_4', text: 'Curve (Stable Swap)', votes: 89 },
      { id: 'opt_5', text: 'Yearn Finance (Vaults)', votes: 67 }
    ],
    totalVotes: 691,
    userVotes: {},
    createdAt: '2025-08-19T15:45:00Z',
    createdBy: 'user_2'
  },
  {
    id: 'block_0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2',
    question: 'NFT 시장의 미래는?',
    options: [
      { id: 'opt_1', text: '게임 & 메타버스 중심', votes: 312 },
      { id: 'opt_2', text: '아트 & 컬렉션 중심', votes: 198 },
      { id: 'opt_3', text: '실용적 유틸리티 중심', votes: 145 },
      { id: 'opt_4', text: '부동산 & 자산 토큰화', votes: 89 }
    ],
    totalVotes: 744,
    userVotes: {},
    createdAt: '2025-08-18T09:15:00Z',
    createdBy: 'user_3'
  },
  {
    id: 'block_0x5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6',
    question: '가장 중요한 블록체인 확장성 솔루션은?',
    options: [
      { id: 'opt_1', text: 'Layer 2 (Rollups)', votes: 267 },
      { id: 'opt_2', text: '샤딩 (Sharding)', votes: 189 },
      { id: 'opt_3', text: '사이드체인 (Sidechains)', votes: 134 },
      { id: 'opt_4', text: '플라즈마 (Plasma)', votes: 78 },
      { id: 'opt_5', text: '상태 채널 (State Channels)', votes: 56 }
    ],
    totalVotes: 724,
    userVotes: {},
    createdAt: '2025-08-17T14:20:00Z',
    createdBy: 'user_4'
  },
  {
    id: 'block_0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4',
    question: '가장 유망한 Web3 게임 장르는?',
    options: [
      { id: 'opt_1', text: 'MMORPG', votes: 198 },
      { id: 'opt_2', text: '카드 게임', votes: 145 },
      { id: 'opt_3', text: '시뮬레이션', votes: 123 },
      { id: 'opt_4', text: '전략 게임', votes: 98 },
      { id: 'opt_5', text: '액션 게임', votes: 76 },
      { id: 'opt_6', text: '퍼즐 게임', votes: 67 }
    ],
    totalVotes: 707,
    userVotes: {},
    createdAt: '2025-08-16T11:30:00Z',
    createdBy: 'user_5'
  },
  {
    id: 'block_0x7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8',
    question: '블록체인 보안에서 가장 중요한 요소는?',
    options: [
      { id: 'opt_1', text: '스마트 컨트랙트 감사', votes: 289 },
      { id: 'opt_2', text: '프라이빗 키 관리', votes: 234 },
      { id: 'opt_3', text: '네트워크 합의 메커니즘', votes: 167 },
      { id: 'opt_4', text: '오라클 보안', votes: 123 }
    ],
    totalVotes: 813,
    userVotes: {},
    createdAt: '2025-08-15T16:45:00Z',
    createdBy: 'user_6'
  }
]

// 블록체인 스타일의 해시 생성 함수
export const generateBlockHash = (): string => {
  const chars = '0123456789abcdef'
  let hash = 'block_0x'
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)]
  }
  return hash
}

// 투표 데이터 업데이트 함수
export const updatePollVotes = (polls: Poll[], pollId: string, optionId: string, userId: string): Poll[] => {
  return polls.map(poll => {
    if (poll.id === pollId) {
      const updatedOptions = poll.options.map(option => {
        if (option.id === optionId) {
          return { ...option, votes: option.votes + 1 }
        }
        return option
      })
      
      return {
        ...poll,
        options: updatedOptions,
        totalVotes: poll.totalVotes + 1,
        userVotes: {
          ...poll.userVotes,
          [userId]: optionId
        }
      }
    }
    return poll
  })
}
