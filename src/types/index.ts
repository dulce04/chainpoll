export interface User {
  id: string
  nickname: string
  profileImage?: string
  email?: string
}

export interface PollOption {
  id: string
  text: string
  votes: number
}

export interface Poll {
  id: string
  question: string
  options: PollOption[]
  totalVotes: number
  userVotes: Record<string, string>
  createdAt: string
  createdBy: string
}

export interface VoteData {
  pollId: string
  optionId: string
  userId: string
}
