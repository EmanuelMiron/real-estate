# Agent Profile Cards Component

A comprehensive set of React components for displaying luxury real estate agent profiles with advanced features.

## Features

### AgentProfileCard Component
- Professional agent profiles with luxury styling
- Availability status indicators with color coding
- Performance metrics display (properties sold, average sale price, etc.)
- Interactive features (contact buttons, schedule meeting, favorites)
- Expandable sections for additional details
- Loading skeletons for better UX
- Responsive design for all screen sizes
- Accessibility support (ARIA labels, keyboard navigation)

### AgentProfileCards Container
- Grid layout for multiple agent profiles
- Search and filtering capabilities
- Sorting options (by rating, experience, properties sold)
- Statistics section showcasing team performance
- Responsive design

## Usage

```tsx
import { AgentProfileCard, AgentProfileCards } from './components/AgentProfileCards';

// Individual card
<AgentProfileCard agent={agentData} />

// Full page with filtering
<AgentProfileCards />
```

## Data Structure

The components use the `AgentProfile` type defined in `src/types/agent.ts`:

```ts
interface AgentProfile {
  id: string;
  name: string;
  title: string;
  yearsOfExperience: number;
  photo: string;
  specializations: string[];
  contact: {
    phone: string;
    email: string;
    socialMedia: {
      linkedin?: string;
      instagram?: string;
      facebook?: string;
    };
  };
  rating: number;
  reviewCount: number;
  languages: string[];
  status: 'available' | 'busy' | 'offline';
  nextAvailable?: string;
  lastUpdated: string;
  propertiesSold: {
    lifetime: number;
    thisYear: number;
  };
  averageSalePrice: number;
  clientSatisfaction: number;
  responseTime: {
    average: number;
    fastest: number;
  };
}
```

## Customization

The components use Tailwind CSS for styling and can be easily customized by modifying the classes directly or by updating the Tailwind configuration.

## Color Scheme

The components use a luxury gold/white/gray color scheme:
- Gold accents for primary actions and highlights
- White and light gray backgrounds for cards
- Dark text for readability
- Color-coded status indicators (green for available, amber for busy, gray for offline)

## Responsive Design

The components are fully responsive and will adapt to different screen sizes:
- 1 column on mobile
- 2 columns on tablet
- 3 columns on desktop
- 4 columns on large screens