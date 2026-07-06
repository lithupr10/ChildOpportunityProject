import { LibraryActivity, Child } from './types';

export const INITIAL_CHILDREN: Child[] = [
  {
    id: 'child-1',
    name: 'Alex Johnson',
    age: 8,
    interests: ['STEM', 'Reading'],
    avatarColor: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    // High-quality cute child avatar of boy
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'child-2',
    name: 'Emma Johnson',
    age: 5,
    interests: ['Arts & Crafts', 'Social & Play'],
    avatarColor: 'bg-rose-50 text-rose-700 border-rose-100',
    // High-quality cute child avatar of girl
    photoUrl: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const AVAILABLE_INTERESTS = [
  'Reading',
  'STEM',
  'Arts & Crafts',
  'Social & Play',
  'Music & Dance',
  'Outdoor Activities',
  'Board Games'
];

export const MOCK_LIBRARY_ACTIVITIES: LibraryActivity[] = [
  {
    id: 'act-1',
    title: 'Story Time Adventure',
    libraryName: 'Central Library',
    address: '400 Library Plaza, Central Area',
    distance: 0.8,
    dateTime: '2026-06-22T10:00:00',
    dateLabel: 'May 22, 2026',
    dayOfWeek: 'Monday',
    time: '10:00 AM - 11:00 AM',
    ageGroup: 'early_reader',
    ageLabel: '6-8 Years',
    description: 'Join us for animated reading, funny puppet performances of classical fables, and a small sing-along circle! Parents are encouraged to participate alongside their little ones.',
    category: 'Reading',
    spotsLeft: 8,
    priceLabel: 'Free',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=500' // books stacked
  },
  {
    id: 'act-2',
    title: 'Little Scientists Workshop',
    libraryName: 'Westside Library',
    address: '891 Windsor Blvd, West End',
    distance: 1.4,
    dateTime: '2026-06-25T14:00:00',
    dateLabel: 'May 25, 2026',
    dayOfWeek: 'Thursday',
    time: '2:00 PM - 3:30 PM',
    ageGroup: 'early_reader',
    ageLabel: '6-8 Years',
    description: 'Chemistry and physics labs for young curious minds. We construct miniature chemical reactions, learn how battery circuits work, and perform safe table-top bubble science!',
    category: 'STEM',
    spotsLeft: 5,
    priceLabel: 'Free',
    imageUrl: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&q=80&w=500' // test tubes / vials
  },
  {
    id: 'act-3',
    title: 'Art & Craft Fun',
    libraryName: 'Community Library',
    address: '1420 Pine Street, Meadowbrook',
    distance: 2.1,
    dateTime: '2026-06-28T11:00:00',
    dateLabel: 'May 28, 2026',
    dayOfWeek: 'Sunday',
    time: '11:00 AM - 12:30 PM',
    ageGroup: 'early_reader',
    ageLabel: '6-8 Years',
    description: 'A messy, interactive painting and scale constructing cardboard event. Kids build miniature fantasy castles with cardboard and customized bright child-safe acrylic watercolors.',
    category: 'Arts & Crafts',
    spotsLeft: 12,
    priceLabel: '$5',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=500' // paints & brushes
  },
  {
    id: 'act-4',
    title: 'LEGO Mindstorms Robotics Lab',
    libraryName: 'Central Library',
    address: '400 Library Plaza, Central Area',
    distance: 0.8,
    dateTime: '2026-06-26T15:30:00',
    dateLabel: 'May 26, 2026',
    dayOfWeek: 'Friday',
    time: '3:30 PM - 5:00 PM',
    ageGroup: 'tween',
    ageLabel: '9-12 Years',
    description: 'Build, program, and test your own smart robots in teams! Perfect for curious minds who want to understand early structural logic and programming basics using LEGO bricks.',
    category: 'STEM',
    spotsLeft: 4,
    priceLabel: 'Free',
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=500' // engineering/blocks
  },
  {
    id: 'act-5',
    title: 'Bilingual Teddy Bear Tea Party',
    libraryName: 'Westside Library',
    address: '891 Windsor Blvd, West End',
    distance: 1.4,
    dateTime: '2026-06-23T11:00:00',
    dateLabel: 'May 23, 2026',
    dayOfWeek: 'Tuesday',
    time: '11:00 AM - 12:00 PM',
    ageGroup: 'toddler',
    ageLabel: '3-5 Years',
    description: 'A cozy English-Spanish gathering centered around interactive books, simple songs, counting exercises, and tea parties. Children are invited to bring their favorite stuffed animal!',
    category: 'Social & Play',
    spotsLeft: 10,
    priceLabel: 'Free',
    imageUrl: 'https://images.unsplash.com/photo-1555448049-816dab555433?auto=format&fit=crop&q=80&w=500' // bear toys or tea cups
  },
  {
    id: 'act-6',
    title: 'Creative Writing & Comics Workshop',
    libraryName: 'Community Library',
    address: '1420 Pine Street, Meadowbrook',
    distance: 2.1,
    dateTime: '2026-06-27T13:30:00',
    dateLabel: 'May 27, 2026',
    dayOfWeek: 'Saturday',
    time: '1:30 PM - 3:00 PM',
    ageGroup: 'tween',
    ageLabel: '9-12 Years',
    description: 'Unlock your child\'s interior storyteller. This session focuses on comic panels creation, dialogue writing, character sketching, and basic storybook storyboards.',
    category: 'Reading',
    spotsLeft: 7,
    priceLabel: '$2',
    imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=500' // reading comics / cartoon books
  }
];

