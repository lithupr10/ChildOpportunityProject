export interface Child {
  id: string;
  name: string;
  age: number;
  interests: string[];
  avatarColor: string; // Tailwind class
  photoUrl?: string; // Predefined cute kid avatar identifier
}

export interface LibraryActivity {
  id: string;
  title: string;
  libraryName: string;
  address: string;
  distance: number; // in miles
  dateTime: string; // ISO or human-readable
  dateLabel: string; // e.g. "May 22, 2026"
  dayOfWeek: string; 
  time: string; 
  ageGroup: 'toddler' | 'early_reader' | 'tween'; // Toddler (0-4), Early Reader (5-8), Tween (9-12)
  ageLabel: string; // e.g. "3-5 Years" or "6-8 Years"
  description: string;
  category: 'Reading' | 'STEM' | 'Arts & Crafts' | 'Social & Play';
  spotsLeft: number;
  priceLabel: string; // e.g. "Free" or "$5"
  imageUrl: string; // Dynamic placeholder matching the topic
}

export interface Booking {
  id: string;
  activityId: string;
  childId: string;
  dateTimeAdded: string;
}

export interface ParentNotification {
  id: string;
  type: 'upcoming_event' | 'new_activity' | 'booking_success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export type ViewState = 'login' | 'register' | 'dashboard';
export type DashboardTab = 
  | 'dashboard' 
  | 'explore' 
  | 'calendar' 
  | 'children' 
  | 'notifications' 
  | 'bookings' 
  | 'settings' 
  | 'help';

