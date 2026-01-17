
export enum AppScreen {
  HOME = 'home',
  VAULT = 'vault',
  ASSISTANT = 'assistant',
  COMMUNITY = 'community',
  PROFILE = 'profile',
  PRICING = 'pricing',
  CREATE_WILL = 'create_will',
  MARKET_STATS = 'market_stats'
}

export interface Asset {
  id: string;
  name: string;
  type: string;
  value: string;
  status: 'verified' | 'pending' | 'locked';
  icon: string;
}

export interface Heir {
  id: string;
  name: string;
  relationship: string;
  allocation: number;
  status: 'verified' | 'pending';
  avatar: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}
