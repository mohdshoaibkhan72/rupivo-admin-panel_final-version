
export enum LenderType {
  BANK = 'Bank',
  NBFC = 'NBFC',
  FINTECH = 'Fintech'
}

export enum LenderStatus {
  LIVE = 'Live',
  PAUSED = 'Paused',
  PILOT = 'Pilot'
}

export interface Lender {
  id: string;
  name: string;
  type: LenderType;
  status: LenderStatus;
  priorityRank: number;
  minTicket: number;
  maxTicket: number;
  maxDailyApprovals: number;
  slaMinutes: number;
  rejectionRate: number; // Simulated for dashboard
  logoUrl?: string; // Base64 or URL string
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  pan: string;
  creditScore: number;
  status: 'Active' | 'Blocked';
  registrationDate: string;
}

export interface RuleCondition {
  id?: string; // unique id for react keys
  field: string;
  operator: 'gt' | 'lt' | 'eq' | 'gte' | 'lte' | 'neq';
  value: string | number;
}

export interface RuleConditionGroup {
  id: string;
  conditions: RuleCondition[];
}

export interface Rule {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  priority: number;
  version: number;
  lastUpdated?: string;
  conditionGroups: RuleConditionGroup[]; // Outer array is OR, Inner array is AND
  history?: Rule[]; // Stores previous versions
  action: {
    type: 'ROUTE' | 'BLOCK' | 'LIMIT_TICKET';
    target?: string;
    value?: number;
  };
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
  impactLevel: 'High' | 'Medium' | 'Low';
}

export interface RankingWeights {
  approvalProbability: number;
  emiAffordability: number;
  trustScore: number;
  tat: number;
}

export interface RiskConfig {
  hardStopDpd: number;
  minIncome: number;
  minAge: number;
  maxApps30Days: number;
  blacklistedStates: string[];
}

// --- Application Tracking Types ---

export interface TimelineEvent {
  id: string;
  stage: 'KYC' | 'Underwriting' | 'Lender Match' | 'Offer' | 'Disbursal';
  status: 'Success' | 'Pending' | 'Failed' | 'Warning';
  title: string;
  timestamp: string;
  details?: string;
  metadata?: Record<string, any>; // For advanced system logs
}

export interface Application {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  requestDate: string;
  lastUpdated: string;
  status: 'Draft' | 'Submitted' | 'In Progress' | 'Action Required' | 'Approved' | 'Rejected' | 'Disbursed';
  currentStage: string;
  lenderName?: string;
  riskScore: number;
  timeline: TimelineEvent[];
}

// --- User Management Types ---

export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  RISK_HEAD = 'Risk Head',
  BUSINESS_HEAD = 'Business Head',
  OPS_TEAM = 'Ops Team',
  TECH = 'Tech'
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  department: string;
  avatar?: string;
}

// Renamed from SalesPoint to SalesEmployee to reflect business logic
export interface SalesEmployee {
  id: string;
  name: string;
  employeeId: string;
  designation: 'Area Manager' | 'Sales Officer' | 'Regional Head';
  region: string; // e.g., "Mumbai South"
  status: 'Active' | 'Inactive';
  partnersOnboarded: number; // Count of DSAs/Agents managed
  directSalesVolume: number; // Volume of loans sold directly
}

export interface ReferralPartner {
  id: string;
  name: string;
  type: 'Individual' | 'Agency' | 'App';
  referralCode: string;
  commissionRate: number; // Percentage
  totalReferrals: number;
  earnings: number;
  status: 'Active' | 'Suspended';
  phone: string;
  managedBy?: string; // ID of the SalesEmployee who onboarded them
}
