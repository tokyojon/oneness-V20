export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  role: string;
  honor_points: number;
  wnp_balance: number;
  anonymity_level: number;
  soul_archetype: string | null;
  bio: string | null;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string | null;
  image_url: string | null;
  seller_id: string;
}

export interface CommunityThread {
  id: string;
  title: string;
  content: string | null;
  category: string | null;
  author_id: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string | null;
  created_at: string;
}

export interface Task {
  id: string;
  title: string;
  status: string;
  energy_level: string;
  scheduled_at: string | null;
}
