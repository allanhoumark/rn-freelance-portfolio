export type Project = {
  title: string;
  description: string;
  tech: string[];
  href?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: 'Fitness Coach App',
    description: 'React Native + Expo app for workout tracking with offline mode and push notifications.',
    tech: ['React Native', 'Expo', 'React Navigation', 'Zustand', 'Firebase', 'EAS'],
    href: '#',
    image: '/images/placeholder1.jpg'
  },
  {
    title: 'Fintech Wallet',
    description: 'Secure wallet with biometric auth, GraphQL API integration, and deep links.',
    tech: ['React Native', 'Reanimated', 'GraphQL', 'Apollo', 'Fastlane'],
    href: '#',
    image: '/images/placeholder2.jpg'
  },
  {
    title: 'Marketplace App',
    description: 'High-performance listings, search, and chat. Deployed to App Store and Play.',
    tech: ['React Native', 'Expo', 'React Query', 'REST', 'Firebase', 'CI/CD'],
    href: '#',
    image: '/images/placeholder3.jpg'
  }
];
