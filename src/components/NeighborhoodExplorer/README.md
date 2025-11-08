# Neighborhood Explorer Component

A comprehensive neighborhood exploration component for luxury real estate websites.

## Features

- Interactive map with property markers and points of interest
- Property details panel
- Points of interest categories (schools, restaurants, transit, shopping, parks, healthcare)
- Map controls (zoom, fullscreen, current location)
- Search functionality
- Neighborhood statistics and insights
- Responsive design
- Luxury aesthetic with gold/white/gray color scheme

## Usage

```jsx
import NeighborhoodExplorer from './components/NeighborhoodExplorer';

function App() {
  return (
    <div className="App">
      <NeighborhoodExplorer />
    </div>
  );
}
```

## Components

1. **NeighborhoodExplorer** - Main component that orchestrates all functionality
2. **MapComponent** - Interactive map visualization with markers
3. **SearchBar** - Location and property search functionality
4. **InfoPanel** - Property details and neighborhood insights
5. **POICategories** - Points of interest category filters

## Data Structure

The component uses mock data for properties and points of interest. In a real implementation, this would be replaced with actual data from APIs.

## Customization

- Colors can be customized through Tailwind CSS classes
- Map provider can be swapped (currently uses a mock implementation)
- Data sources can be connected to real estate APIs
- Additional POI categories can be added easily

## Dependencies

- React (with Hooks)
- TypeScript
- Tailwind CSS