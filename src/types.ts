export type AppTab = 'home' | 'friends' | 'subscription' | 'profile' | 'HOME' | 'FRIENDS' | 'SUBSCRIPTION' | 'PROFILE';

export type CallState = 'IDLE' | 'SEARCHING' | 'CONNECTING' | 'IN_CALL' | 'ENDED' | 'ERROR';

export type AuthStep = 'EMAIL' | 'OTP' | 'SUCCESS' | 'LOGIN' | 'SIGNUP';

export interface UserAccount {
  userId: string;
  friendCode: string;
  displayName: string;
  email: string;
  phoneNumber?: string;
  isGuest: boolean;
  isSubscribed: boolean;
  subscriptionExpiryDate?: string | null;
  googlePlayOrderId?: string | null;
  avatarUri?: string | null;
  avatarColorIndex?: number;
  profileImageUri?: string | null;
  totalTalkTimeSeconds: number;
  totalCallsMade?: number;
  streakDays: number;
}

export interface Friend {
  id: string;
  friendCode: string;
  name: string;
  isOnline: boolean;
  avatarColorIndex: number;
  lastMessage: string;
  lastMessageTime: string;
  level: string;
  streak: number;
  location: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timeFormatted: string;
}

export const MAX_FREE_CALL_SECONDS = 600;
