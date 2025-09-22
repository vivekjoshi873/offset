# Carbon Credits Dashboard

A modern, responsive dashboard for managing and verifying carbon credits. Built with React, TypeScript, and Tailwind CSS, this application provides a clean interface for viewing credit details, searching/filtering, and generating official retirement certificates.

## Features

- **Interactive Dashboard**: Clean, professional interface displaying all carbon credits
- **Real-time Search & Filter**: Search by project name or vintage year, filter by status
- **Detailed Views**: Modal dialogs with comprehensive credit information
- **Certificate Generation**: Download formatted HTML certificates with official styling
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Status Management**: Clear visual indicators for Active and Retired credits

## Design Decisions

### Main Page vs Details

**Main Page Focus:**
- Overview cards showing key statistics (total, active, retired credits)
- Grid layout for easy scanning of multiple credits
- Essential information only: project name, UNIC ID, vintage, and status
- Quick action buttons for viewing details and downloading certificates

**Details View:**
- Modal overlay to maintain context while showing full information
- Expanded project description and additional metadata
- Larger, more prominent display of key identifiers
- Focused certificate download functionality

**Rationale:** The main page prioritizes discoverability and quick access to essential information, while details views provide comprehensive data for specific credits without losing context.

### Clean Design Choices

1. **Color System:**
   - Green (#10B981) for active/success states to represent environmental positivity
   - Gray (#6B7280) for retired/neutral states
   - Blue accents for informational content
   - High contrast ratios for accessibility

2. **Typography Hierarchy:**
   - Clear font weight differentiation (regular, medium, semibold, bold)
   - Consistent spacing using 8px base unit
   - Readable line heights (1.5 for body, 1.2 for headings)

3. **Layout & Spacing:**
   - Generous white space to reduce cognitive load
   - Card-based design for clear content grouping
   - Consistent padding/margins throughout
   - Responsive grid that adapts from 1 column (mobile) to 3 columns (desktop)

4. **Micro-interactions:**
   - Subtle hover states on interactive elements
   - Smooth transitions (200-300ms) for state changes
   - Visual feedback for all user actions

### Performance Optimization for Scale

**Current Implementation:**
- Client-side filtering using useMemo for efficient re-computation
- Single JSON data source loaded once on app initialization

**Scaling to 10,000+ Credits:**

1. **Data Management:**
   - Implement server-side pagination (50-100 credits per page)
   - Add database indexing on searchable fields (project_name, vintage, status)
   - Use React Query or SWR for intelligent caching and background updates

2. **Search Optimization:**
   - Debounced search input (300ms delay) to reduce API calls
   - Server-side filtering and full-text search
   - Consider Elasticsearch or similar for complex search requirements

3. **UI Performance:**
   - Virtual scrolling for large lists using libraries like react-window
   - Lazy loading of credit details and images
   - Memoization of expensive components and calculations

4. **Code Splitting:**
   - Route-based code splitting for different dashboard sections
   - Lazy load certificate generator and modal components
   - Optimize bundle size with tree shaking

5. **Caching Strategy:**
   - Browser caching for static assets
   - Service worker for offline functionality
   - Redis cache for frequently accessed data

## Technical Implementation

### Architecture
- **Component-based**: Modular React components with clear separation of concerns
- **Custom Hooks**: Centralized state management and business logic
- **TypeScript**: Full type safety and better developer experience
- **Utility Functions**: Reusable functions for certificate generation

### File Structure
```
src/
├── components/          # Reusable UI components
├── data/               # Static data files
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── App.tsx            # Main application component
```

### Key Technologies
- **React 18**: Latest React features with TypeScript support
- **Tailwind CSS**: Utility-first CSS for rapid styling
- **Lucide React**: Consistent, high-quality icons
- **Vite**: Fast development and build tooling

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Certificate Generation

The certificate download feature generates a styled HTML document that includes:
- Official formatting with professional styling
- All credit details (UNIC ID, project name, vintage, status)
- Generation timestamp
- Print-optimized layout
- Automatic download and print preview

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- PDF certificate generation using libraries like jsPDF or Puppeteer
- Bulk certificate downloads for multiple credits
- Integration with blockchain for certificate verification
- Advanced filtering options (date ranges, project types)
- Data visualization for carbon credit trends
- Export functionality for credit data (CSV, Excel)