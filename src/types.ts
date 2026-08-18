export interface QuestionItem {
  id: number;
  question: string;
  page: number;
  category: 'mengenal-allah' | 'cinta-rasulullah' | 'adab-perasaan';
  categoryTitle: string;
  contextHint: string;
  parentTips: string;
  idealMoment: string;
}

export interface EbookSeries {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  color: string;
  description: string;
  questionsCount: number;
  items: QuestionItem[];
}

export interface BonusItem {
  id: string;
  title: string;
  subtitle: string;
  value: number;
  icon: string;
  description: string;
  badge: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  avatar: string;
  story: string;
  quote: string;
  rating: number;
  childAge: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  originalPrice: number;
  promoPrice: number;
  discountPercent: number;
  isPopular?: boolean;
  features: string[];
}

export interface OrderData {
  fullName: string;
  whatsapp: string;
  email: string;
  childName: string;
  childAge: string;
  planId: string;
  paymentMethod: string;
  notes: string;
}
