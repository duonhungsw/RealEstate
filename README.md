# Premium Estate - Real Estate Listing Platform

A modern, multilingual real estate listing platform built with Next.js 16, featuring property search, filtering, and interactive maps.

## Features

- **Multilingual Support**: Vietnamese, English, and Japanese
- **Authentication System**: Login/logout functionality with mock API
- **Property Listings**: Browse properties with advanced filtering
- **Detailed Property Views**: Image galleries, videos, and interactive maps
- **Contact System**: Contact form for property inquiries
- **Responsive Design**: Mobile-first design with Navy-Gold-White color scheme

## Architecture

The project follows clean architecture principles:

```
app/              - Next.js routing and pages
components/       - Reusable UI components (no API calls)
services/         - API service layer (ONLY place for API calls)
hooks/            - Custom hooks (business logic, calls services)
store/            - Global state management (Zustand)
types/            - TypeScript interfaces
constants/        - Constants and configuration
utils/            - Utility functions
```

### Key Principles

- **Separation of Concerns**: Pages don't call APIs directly → use hooks → call services
- **Component Purity**: UI components are pure and reusable
- **Type Safety**: Full TypeScript support with defined interfaces
- **i18n Ready**: Translation system for multi-language support

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI)
- **State Management**: Zustand
- **Maps**: Leaflet
- **Icons**: Lucide React

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Demo Credentials

- **Email**: demo@example.com
- **Password**: password

## Pages

- `/` - Home page with featured properties
- `/login` - Authentication page
- `/properties` - Property listing with filters
- `/properties/[id]` - Detailed property view with map

## Color Scheme

- **Navy**: #0B1C2D (Primary)
- **Gold**: #C9A24D (Secondary/Accent)
- **White**: #FFFFFF (Background)

## Project Structure Highlights

### Services Layer
All API calls go through the services layer:
- `services/auth.service.ts` - Authentication API
- `services/property.service.ts` - Property API
- `services/contact.service.ts` - Contact form API

### Hooks
Business logic hooks that consume services:
- `hooks/use-auth.ts` - Authentication logic
- `hooks/use-properties.ts` - Property fetching logic
- `hooks/use-contact.ts` - Contact form logic

### Store
Global state management:
- `store/auth-store.ts` - User authentication state
- `store/locale-store.ts` - Language preference

### Components
Pure UI components:
- `components/header.tsx` - Navigation header
- `components/footer.tsx` - Site footer
- `components/property-card.tsx` - Property card display
- `components/property-filters.tsx` - Filter sidebar
- `components/property-gallery.tsx` - Image gallery with lightbox
- `components/property-map.tsx` - Leaflet map integration
- `components/contact-modal.tsx` - Contact form modal
- `components/pagination.tsx` - Pagination controls
- `components/locale-switcher.tsx` - Language selector

## Filters

The property listing page includes comprehensive filters:
- **Location**: City, District, Ward
- **Price Range**: Preset ranges or custom
- **Property Type**: Apartment, House, Studio, Room, Duplex, Penthouse
- **Area Range**: Square meters
- **Rooms**: Bedrooms and Bathrooms

## Map Integration

Properties display on an interactive Leaflet map with:
- OpenStreetMap tiles
- Marker with property name
- Coordinates display
- Zoom controls

## Environment Variables

Currently using mock APIs. For production:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

## License

MIT
