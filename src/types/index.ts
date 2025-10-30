export interface User {
  id: number;
  fname: string;
  lname: string;
  username: string;
  email: string;
  phone_number?: string;
  avatar?: string;
  userlevel: number;
  email_verified_at?: string;
  phone_verified_at?: string;
  pin: string;
  referral_code: string;
  hear_about_us: string;
  registration_status: 'completed' | 'incomplete';
  referred_by?: string;
  country_id: number;
  prevent_usage: number;
  created_at: string;
  updated_at: string;
  last_login?: string;
  kyc_status: 'pending' | 'verified' | 'rejected' | 'not_submitted';
  wallet_balance_ngn: number;
  wallet_balance_cyn: number;
  total_transactions: number;
  total_volume: number;
  risk_score: number;
  account_tier: 'basic' | 'premium' | 'vip';
  is_suspended: boolean;
  suspension_reason?: string;
  notes?: string;
  // User Rank (Bronze, Silver, Gold)
  user_rank: 'bronze' | 'silver' | 'gold';
  // Sell Desk Fields
  total_sell_volume: number; // Total amount sold in USD
  total_sell_count: number; // Number of sell transactions
  sell_usdt_wallet_balance: number; // USDT balance for selling
  sell_usdt_ledger_balance_ngn: number; // NGN ledger balance for sell operations
  // Buy Desk Fields
  total_buy_volume: number; // Total amount bought in NGN
  total_buy_count: number; // Number of buy transactions
  buy_usdt_wallet_balance_ngn: number; // NGN balance for buying USDT
  buy_usdt_ledger_balance_ngn: number; // NGN ledger balance for buy operations
  // Cashback Fields
  cashback_wallet_balance: number; // NGN cashback balance
  total_cashback_earned: number; // Total cashback earned
  // Freeze/Ban Fields
  is_frozen: boolean;
  frozen_at?: string;
  frozen_reason?: string;
  frozen_by?: string;
  is_banned: boolean;
  banned_at?: string;
  banned_reason?: string;
  banned_by?: string;
  // Business Account Fields
  account_type: 'individual' | 'business';
  business_name?: string;
  business_registration_number?: string;
  business_address?: string;
  business_phone?: string;
  business_email?: string;
  business_website?: string;
  business_description?: string;
  tax_identification_number?: string;
  business_license_number?: string;
  business_verification_status: 'pending' | 'verified' | 'rejected' | 'not_submitted';
  business_documents?: BusinessDocument[];
}

export interface BusinessDocument {
  id: number;
  user_id: number;
  document_type: 'cac_certificate' | 'tax_certificate' | 'business_license' | 'memorandum' | 'utility_bill' | 'bank_statement';
  document_name: string;
  document_url: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string;
  verified_by?: string;
  verified_at?: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: number;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'exchange' | 'sell' | 'buy' | 'swap' | 'cashback';
  amount: number;
  currency: 'NGN' | 'CYN' | 'USD' | 'USDT';
  status: 'pending' | 'completed' | 'failed' | 'cancelled' | 'declined';
  description: string;
  payment_method: string;
  reference: string;
  fee: number;
  exchange_rate?: number;
  recipient_name?: string;
  recipient_account?: string;
  bank_name?: string;
  transaction_hash?: string;
  approval_status: 'auto_approved' | 'manual_review' | 'approved' | 'rejected';
  approved_by?: string;
  approved_at?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Cashback {
  id: number;
  user_id: number;
  transaction_id: string;
  amount: number;
  currency: 'NGN';
  cashback_percentage: number;
  status: 'pending' | 'credited' | 'expired';
  source_transaction_type: 'sell' | 'buy' | 'swap';
  source_transaction_amount: number;
  expires_at?: string;
  credited_at?: string;
  created_at: string;
}

export interface SwapTransaction {
  id: string;
  user_id: number;
  from_currency: 'NGN' | 'USDT' | 'USD' | 'CYN';
  to_currency: 'NGN' | 'USDT' | 'USD' | 'CYN';
  from_amount: number;
  to_amount: number;
  exchange_rate: number;
  fee: number;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  reference: string;
  created_at: string;
  updated_at: string;
}

export interface Beneficiary {
  id: number;
  user_id: number;
  name: string;
  account_number: string;
  bank_name: string;
  bank_code: string;
  account_type: 'savings' | 'current' | 'domiciliary';
  currency: 'NGN' | 'CYN' | 'USD';
  is_verified: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserNotification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  action_url?: string;
  created_at: string;
}

export interface VirtualAccount {
  id: number;
  user_id: number;
  account_number: string;
  account_name: string;
  bank_name: string;
  currency: 'NGN' | 'CYN';
  is_active: boolean;
  created_at: string;
}

export interface KYCDocument {
  id: number;
  user_id: number;
  document_type: 'passport' | 'drivers_license' | 'national_id' | 'utility_bill' | 'bank_statement';
  document_url: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string;
  verified_by?: string;
  verified_at?: string;
  created_at: string;
}

export interface UserActivity {
  id: number;
  user_id: number;
  action: string;
  description: string;
  ip_address: string;
  user_agent: string;
  location?: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'new' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

export interface Country {
  id: number;
  name: string;
  code: string;
  currency: string;
  currency_symbol: string;
  phone_code: string;
  flag: string;
  is_active: boolean;
  created_at: string;
}

export interface PaginationData {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}