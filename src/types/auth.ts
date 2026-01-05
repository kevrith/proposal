export interface UserProfile {
  userId: string;
  pinHash: string;
  pinHint: string;
  hasSeenProposal: boolean;
  proposalResponse: 'pending' | 'yes' | 'no';
  apologyResponse: 'pending' | 'yes' | 'no';
  lastLoginDate: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  hasPin: boolean;
}
