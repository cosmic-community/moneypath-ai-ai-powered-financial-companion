// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// User profile
export interface User extends CosmicObject {
  type: 'users';
  metadata: {
    phone_number: string;
    preferred_language: 'en' | 'hi';
    name: string;
    age: number;
    occupation: string;
    household_size: number;
    monthly_income: number;
    monthly_expenses: number;
    location?: string;
    onboarding_completed: boolean;
    profile_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Financial goal
export interface Goal extends CosmicObject {
  type: 'goals';
  metadata: {
    user: User;
    category: 'education' | 'farming' | 'marriage' | 'health' | 'business' | 'home' | 'other';
    target_amount: number;
    current_amount: number;
    time_frame: number;
    status: 'active' | 'completed' | 'paused';
    priority: 'high' | 'medium' | 'low';
    created_date: string;
  };
}

// Government scheme
export interface Scheme extends CosmicObject {
  type: 'schemes';
  metadata: {
    description: string;
    eligibility_criteria: string;
    income_bracket: string;
    occupation_types: string[];
    age_range: string;
    benefits: string;
    application_link?: string;
    category: string;
    language_content: {
      en: {
        description: string;
        benefits: string;
        eligibility: string;
      };
      hi: {
        description: string;
        benefits: string;
        eligibility: string;
      };
    };
  };
}

// Financial literacy content
export interface LiteracyContent extends CosmicObject {
  type: 'literacy_content';
  metadata: {
    category: 'saving' | 'budgeting' | 'schemes' | 'investment' | 'glossary';
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    content_type: 'article' | 'video' | 'glossary_term' | 'tutorial';
    language_content: {
      en: {
        title: string;
        content: string;
        summary?: string;
      };
      hi: {
        title: string;
        content: string;
        summary?: string;
      };
    };
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    audio_enabled: boolean;
  };
}

// Chat conversation
export interface ChatLog extends CosmicObject {
  type: 'chat_logs';
  metadata: {
    user?: User;
    session_id: string;
    messages: Array<{
      role: 'user' | 'assistant';
      content: string;
      timestamp: string;
      language: 'en' | 'hi';
    }>;
    language: 'en' | 'hi';
  };
}

// Alert notification
export interface Alert extends CosmicObject {
  type: 'alerts';
  metadata: {
    user: User;
    alert_type: 'overspending' | 'goal_delay' | 'scheme_eligibility' | 'general';
    severity: 'info' | 'warning' | 'critical';
    message: string;
    message_hi: string;
    read: boolean;
    created_date: string;
  };
}

// Financial profile
export interface FinancialProfile extends CosmicObject {
  type: 'financial_profiles';
  metadata: {
    user: User;
    savings_rate: number;
    expense_ratio: number;
    risk_tolerance: 'low' | 'medium' | 'high';
    income_stability: 'unstable' | 'moderate' | 'stable';
    financial_persona: 'saver' | 'spender' | 'planner' | 'investor';
    health_score: number;
    last_updated: string;
  };
}

// Recommendation
export interface Recommendation extends CosmicObject {
  type: 'recommendations';
  metadata: {
    user: User;
    scheme: Scheme;
    match_score: number;
    reason: string;
    reason_hi: string;
    status: 'active' | 'dismissed' | 'applied';
    created_date: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Language type
export type Language = 'en' | 'hi';

// Onboarding step
export interface OnboardingStep {
  id: string;
  question_en: string;
  question_hi: string;
  type: 'text' | 'number' | 'select' | 'multiselect';
  options?: Array<{
    value: string;
    label_en: string;
    label_hi: string;
  }>;
  required: boolean;
  field_name: string;
}

// Dashboard stats
export interface DashboardStats {
  totalGoals: number;
  activeGoals: number;
  completedGoals: number;
  totalSavings: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsRate: number;
  healthScore: number;
}

// Expense category
export interface ExpenseCategory {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}