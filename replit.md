# MyBlak Platform - Replit.md

## Overview

MyBlak is a comprehensive Pan-African cultural platform built as a full-stack web application. The system serves as a digital ecosystem celebrating African heritage, offering multiple integrated platforms including streaming content, marketplace functionality, language learning, research resources, and correspondent networks. The application features a modern React frontend with a Node.js/Express backend, utilizing PostgreSQL for data persistence and Drizzle ORM for database operations.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom MyBlak brand colors and theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Animations**: Framer Motion for smooth user interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with JSON responses
- **Middleware**: Custom logging, JSON parsing, and error handling
- **Development**: Hot reload with Vite middleware integration

### Database Architecture
- **Database**: PostgreSQL 16
- **ORM**: Drizzle ORM with TypeScript-first approach
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Connection**: Neon Database serverless PostgreSQL with connection pooling

## Key Components

### Data Models
- **Enhanced User System**: Role-based access (buyer/seller/admin) with cultural background tracking
- **Comprehensive Vendor Profiles**: Cultural identity, origin stories, verification status, specializations
- **Advanced Product Schema**: Category-specific fields, cultural tags, tribal origins, traditional uses
- **Order Management**: Full fulfillment tracking, commission calculations, vendor earnings
- **Cultural Heritage System**: Reviews, wishlist, analytics, messaging between customers and vendors
- **Newsletter Subscriptions**: Email collection with timestamp tracking
- **Platform Catalog**: TV, marketplace, language hub, research center, correspondents
- **Content Management**: Stories, locations, testimonials with rich metadata
- **Geographic Data**: Location-based content with coordinate mapping

### Frontend Components
- **Hero Section**: Landing page with animated call-to-action
- **Platform Grid**: Interactive showcase of MyBlak ecosystem platforms
- **Stories Carousel**: Featured content with navigation controls
- **Interactive Map**: Geographic exploration of African locations
- **Community Highlights**: User testimonials and ratings display
- **Newsletter Signup**: Email subscription with validation and feedback

### API Endpoints
- `POST /api/newsletter/subscribe`: Email subscription management
- `GET /api/platforms`: Platform catalog retrieval
- `GET /api/stories`: Featured content delivery
- `GET /api/locations`: Geographic location data
- `GET /api/testimonials`: Community feedback collection

**Enhanced Marketplace Endpoints:**
- `GET /api/categories`: Product categories with cultural context
- `POST/GET /api/vendors`: Vendor management and profile operations
- `POST/GET /api/products`: Advanced product operations with cultural filtering
- `POST/GET /api/orders`: Order management with fulfillment tracking
- `POST/GET /api/cart`: Shopping cart operations with selected options
- `POST /api/create-payment-intent`: Stripe payment processing
- `GET /api/reviews`: Product reviews and ratings
- `GET /api/analytics`: Vendor performance analytics

## Data Flow

### Client-Server Communication
1. Frontend makes API requests using TanStack Query for caching and state management
2. Express server processes requests with custom middleware for logging and validation
3. Drizzle ORM handles database operations with type-safe queries
4. JSON responses returned with appropriate error handling and status codes

### Content Management
1. Static content data stored in memory storage implementation
2. Newsletter subscriptions persisted to PostgreSQL database
3. Real-time validation using Zod schemas for data integrity
4. Error boundaries and loading states for robust user experience

## External Dependencies

### Core Libraries
- **UI Components**: Radix UI primitives for accessibility-compliant interfaces
- **Database**: Neon Database serverless PostgreSQL for scalable data storage
- **Validation**: Zod for runtime type checking and schema validation
- **Icons**: Lucide React for consistent iconography
- **Animations**: Framer Motion for performant animations

### Development Tools
- **TypeScript**: Static type checking across frontend and backend
- **ESLint/Prettier**: Code quality and formatting enforcement
- **Vite Plugins**: Runtime error overlay and development tooling
- **Drizzle Kit**: Database schema management and migration tools

## Deployment Strategy

### Replit Configuration
- **Environment**: Node.js 20 with PostgreSQL 16 module
- **Build Process**: Vite production build with Express server bundling
- **Port Configuration**: Server runs on port 5000 with external port 80 mapping
- **Development**: Parallel workflow execution with hot reload support

### Production Deployment
- **Hosting**: Replit autoscale deployment target
- **Build Command**: `npm run build` - Vite client build + esbuild server bundle
- **Start Command**: `npm run start` - Production server execution
- **Environment Variables**: DATABASE_URL for PostgreSQL connection

### Database Management
- **Schema Evolution**: Drizzle migrations in `/migrations` directory
- **Push Command**: `npm run db:push` for schema synchronization
- **Connection**: Environment-based DATABASE_URL configuration

## Changelog
```
Changelog:
- June 18, 2025. Initial setup
- June 18, 2025. Completed vibrant Afro-modern landing page with full functionality
- June 19, 2025. Comprehensive marketplace redesign with enhanced cultural features:
  * Enhanced authentication system with buyer/seller roles and social login
  * Advanced product categorization by cultural heritage, regions, and tribal origins
  * Comprehensive seller dashboard with analytics, cultural storytelling tools
  * Enhanced product filtering by 50+ African cultures, countries, and traditions
  * Integrated payment processing with Stripe for global transactions
  * Cultural storytelling features for authentic heritage preservation
  * Mobile-first responsive design optimized for African vendors
- June 19, 2025. Complete platform ecosystem implementation:
  * Created 6 fully functional platforms: TV, Research, Language Hub, Correspondents, True Identity
  * Integrated navigation system connecting all platforms to main landing page
  * Built comprehensive TV platform with dark mode and video streaming interface
  * Developed research portal with academic-style knowledge base and verification system
  * Created gamified Language Hub with progress tracking and cultural context
  * Built Correspondents platform for community-driven content submission and earnings
  * Implemented True Identity platform for cultural heritage discovery and journey mapping
  * All platforms feature unique Afro-modern design elements and mobile-first responsive layouts
- June 19, 2025. Enhanced visual assets and interactive media components:
  * Added comprehensive MediaGallery component with video/audio/image playback simulation
  * Created InteractiveMap component for exploring African communities and locations
  * Enhanced landing page with immersive hero video background and cultural patterns
  * Upgraded platform cards with preview images and interactive hover effects
  * Improved testimonials with visual headers, verification badges, and engagement indicators
  * Enhanced newsletter section with trust indicators, benefits showcase, and floating elements
  * Added rich cultural pattern overlays and African-inspired design elements throughout
  * Implemented progress indicators, media controls, and authentication badges across platforms
- June 19, 2025. Complete media management system implementation:
  * Created comprehensive MediaUpload component with drag-and-drop functionality
  * Built MediaManager component with grid/list views, search, and filtering capabilities
  * Implemented media-management page with analytics, settings, and permissions tabs
  * Added support for images, videos, audio files, and documents with metadata management
  * Integrated file type detection, progress tracking, and cultural origin tagging
  * Created upload preview system with thumbnail generation and file validation
  * Added media library with sorting, categorization, and batch operations
- June 19, 2025. Real-time content management system implementation:
  * Built comprehensive RealTimeContentManager with collaborative editing capabilities
  * Created LiveContentFeed component for real-time content updates and engagement
  * Implemented content-management page with analytics, collaboration, and scheduling
  * Added WebSocket simulation for real-time updates and live collaboration features
  * Integrated auto-save functionality, version control, and publishing workflows
  * Created dashboard with live metrics, engagement tracking, and cultural impact analytics
  * Added collaborative editing with user presence indicators and real-time notifications
- June 19, 2025. User accounts and personalized experiences implementation:
  * Built comprehensive UserProfile component with cultural background and preferences management
  * Created PersonalizedDashboard with tailored content recommendations and achievements system
  * Implemented user-profile page with tabs for dashboard, profile, content, and activity
  * Added cultural heritage tracking, interests management, and privacy controls
  * Integrated achievement system with progress tracking and social engagement features
  * Created personalized content recommendation engine based on user preferences and activity
  * Added social features including following, messaging, and profile sharing capabilities
- June 19, 2025. Platform navigation enhancement:
  * Added direct navigation links to all platforms from the homepage "Explore Our Platforms" section
  * Enabled users to click platform cards to directly access TV, Marketplace, Research, Language Hub, Correspondents, and True Identity platforms
  * Improved user experience with seamless platform discovery and access
- June 19, 2025. Complete admin authentication system implementation:
  * Built comprehensive admin login system with secure token-based authentication
  * Created professional admin portal layout with responsive sidebar navigation
  * Implemented proper authentication flow with login/logout functionality
  * Added admin dashboard with access to all platform management sections
  * Established role-based access control for admin features
- June 19, 2025. Comprehensive admin and seller portal upgrades:
  * Enhanced admin dashboard with real-time analytics, user growth charts, platform distribution metrics, and system health monitoring
  * Implemented complete content and media management system with upload capabilities, media library, content creation forms, and performance analytics
  * Created comprehensive MediaUpload component with drag-and-drop functionality, progress tracking, and metadata management
  * Built advanced MediaManager with grid/list views, search, filtering, and multi-select capabilities
  * Upgraded seller dashboard with detailed sales analytics, product performance tracking, order management, and customer insights
  * Added interactive charts and data visualizations using Recharts for both admin and seller portals
  * Integrated cultural heritage tracking and African vendor-specific analytics throughout both portals
- June 19, 2025. Enhanced platform menu and featured content showcase:
  * Transformed platforms section into interactive visual menu with preview images from African cultural assets
  * Added unique visual placeholders and platform-specific content for each of the 6 platforms
  * Created platform-specific featured stories section showcasing content from Research Portal, Language Hub, and MyBlak TV
  * Implemented new tab functionality for featured stories with proper linking to respective platforms
  * Enhanced cards with platform-specific branding, colors, and call-to-action buttons
  * Added authentic content examples including Timbuktu libraries research, Yoruba language learning, and Ethiopian coffee ceremony documentary
- June 19, 2025. Complete TV CMS portal rebuild:
  * Built entirely new TvCmsNew component with modern React patterns and proper TypeScript interfaces
  * Implemented comprehensive CRUD operations with proper authentication and error handling
  * Created new backend routes (tv-admin-routes-new.ts) using direct SQL queries for maximum compatibility
  * Added proper form validation, loading states, and user feedback with toast notifications
  * Integrated statistics dashboard showing total, published, draft, and featured content counts
  * Implemented advanced filtering by search query, category, and publication status
  * Added proper mutation handling with automatic cache invalidation for real-time updates
  * Enhanced UI with modern card layouts, status badges, and intuitive action buttons
  * Ensured seamless content synchronization between admin panel and TV platform frontend
- July 13, 2025. Complete modernized TV content management portal rebuild:
  * Built entirely new TvContentManager component with gradient-based modern design and comprehensive functionality
  * Implemented enhanced statistics dashboard with 7 detailed metric cards covering all content analytics
  * Created tabbed content creation form with Basic Info, Cultural Details, and Settings sections
  * Added dual view modes (grid and list) with interactive content cards and comprehensive metadata display
  * Integrated enhanced backend routes (tv-admin-routes-enhanced.ts) with advanced filtering, validation, and bulk operations
  * Added cultural context tracking with African origins, languages, and educational value fields
  * Implemented comprehensive error handling with retry mechanisms and detailed user feedback
  * Enhanced authentication integration with automatic token handling and session management
  * Added gradient-based UI design with African-inspired orange and amber color schemes throughout
- June 19, 2025. Interactive African Cultural Map implementation:
  * Created comprehensive InteractiveCulturalMap component showcasing African regions, cultures, tribes, and ethnicities
- June 19, 2025. Fixed TV platform and admin CMS data persistence and synchronization:
  * Resolved data persistence issue where admin-created content wasn't retained after page refresh
  * Enhanced database integration to properly save and retrieve TV content through PostgreSQL
  * Fixed authentication and authorization for admin content creation endpoints
  * Improved real-time synchronization between admin CMS and public TV platform
  * Standardized category system across admin forms and TV platform frontend
  * Added proper error handling and validation for content creation workflow
- June 19, 2025. Complete TV platform redevelopment with integrated admin CMS:
  * Built modern TV streaming platform with Netflix-style interface and video player
  * Integrated admin CMS with synchronized category system across all interfaces
  * Added comprehensive video playback controls with quality selection, volume, and progress tracking
  * Implemented featured content carousel, trending sections, and advanced filtering
  * Created immersive video player modal with detailed content information sidebar
  * Added authentication-based video access with user interaction features (like, bookmark, share)
  * Enhanced visual design with dark theme, smooth animations, and responsive grid/list views
  * Synchronized categories: History, Folklore, Documentaries, Interviews, Culture & Rituals, Music & Arts
  * Established complete upload-to-display workflow: Admin portal → Database → TV platform frontend
  * Added cultural heritage context, educational value tracking, and creator attribution
- June 19, 2025. Complete TV content management system database integration:
  * Created tv_content table with full schema for video metadata, analytics, and cultural context
  * Fixed authentication issues preventing content uploads in admin portal
  * Synchronized all category options across TV platform, admin CMS, and upload forms
  * Established complete upload-to-database-to-frontend workflow with real-time content updates
  * Integrated proper API endpoints connecting admin uploads to TV platform display
  * Implemented interactive SVG map with clickable regions (West, East, Southern, Central, North Africa)
  * Added detailed cultural information including major tribes (Yoruba, Igbo, Hausa, Maasai, Zulu, Xhosa, etc.), languages, livelihoods, and traditional practices
  * Built modal system with tabbed interface covering Overview, People, Culture, Livelihood, and Heritage
  * Integrated authentic African cultural data including traditional crafts, oral traditions, festivals, and community practices
  * Enhanced with hover effects, tooltips, legends, and comprehensive statistics for cultural exploration
- June 19, 2025. MyBlak Community social platform implementation:
  * Transformed testimonials section into comprehensive social community platform
  * Built complete social media functionality with posts, comments, likes, and user interactions
  * Implemented role-based access: non-logged users see featured highlights, authenticated users get full social features
  * Created database schema for posts, comments, likes, and user follows with proper relationships
  * Built CommunityFeed component with post creation, commenting system, and engagement features
  * Added cultural context tagging, location sharing, and authentic African diaspora content focus
  * Integrated authentication checks for all social interactions with proper fallback messaging
- July 13, 2025. Platform Highlights, Cultural Map, and Community sections added:
  * Created comprehensive PlatformHighlights component showcasing content across all 6 MyBlak platforms
  * Built InteractiveCulturalMap with clickable African regions and detailed cultural information
  * Developed CommunitySection with social features, cultural context, and diaspora engagement
  * Added authentic African cultural data including traditions, languages, festivals, and heritage
  * Integrated all three new sections into main landing page for complete user experience
  * Fixed database schema compatibility issues and column naming inconsistencies
  * Enhanced platform ecosystem with visual storytelling and cultural exploration features
- July 13, 2025. Accurate African map implementation with real geographical features:
  * Created highly accurate SVG map of Africa based on real geographical coordinates and continent outline
  * Added distinctive geographical features: Horn of Africa, Mediterranean coastline, Cape of Good Hope
  * Integrated Madagascar island and major geographical landmarks (Sahara, Congo Basin, Kalahari, Great Rift Valley)
  * Positioned all 54 African countries accurately on the continent with proper geographical placement
  * Enhanced interactive features with region glow effects, animations, and detailed country/feature labeling
  * Improved cultural region positioning to match real African geography (North, West, East, Central, Southern Africa)
- July 14, 2025. Comprehensive update of regional cultural information with authentic African data:
  * Updated all 5 regional datasets with accurate, current demographic and cultural information
  * Expanded country lists to include all 54 African nations properly categorized by region
  * Added authentic ethnic groups, languages, traditions, and spiritual practices for each region
  * Updated population figures to reflect accurate 2024 statistics (total 1.47 billion people)
  * Integrated real cultural artifacts, festivals, historical highlights, and modern influences
  * Enhanced with authentic livelihoods, traditional practices, and contemporary developments
  * Comprehensive coverage of over 300 ethnic groups, 2100+ languages, and diverse cultural traditions
- July 22, 2025. Complete brand logo integration across all platforms:
  * Created centralized Logo component (`client/src/components/Logo.tsx`) for consistent branding
  * Updated all platform navigation headers to use the new unified Logo component
  * Replaced individual logo imports across Home, TV, Marketplace, Research, LanguageHub, Correspondents, and TrueIdentity pages
  * Added multiple size options (sm, md, lg) for flexible logo display
  * Ensured consistent branding in both navigation headers and footers across all platforms
- July 22, 2025. Critical database schema fixes for complete platform functionality:
  * Fixed major column naming mismatches between database (camelCase) and schema definitions (snake_case)
  * Products table: Removed non-existent slug column, fixed culturalContext and inventoryCount columns
  * Vendors table: Updated to match actual database with culturalIdentity, verificationStatus, specializations
  * TV content table: Fixed culturalContext (camelCase) and publishDate columns
  * Research articles: Completely restructured schema to match database (title, slug, content, summary, author_id)
  * Language courses: Changed name to title, added difficulty and isPublished columns
  * Correspondent stories: Simplified schema removing subtitle and non-existent columns
  * All platform statistics API endpoints now functioning correctly with proper error handling
  * Database queries optimized with try-catch blocks for better error handling
- July 22, 2025. Complete MyBlak logo variant system implementation across all platforms:
  * Created comprehensive logo component system with light and dark variants based on background themes
  * Implemented MyBlakLogo base component with automatic variant selection based on backgroundTheme prop
  * Created MyBlakLogoDark and MyBlakLogoLight convenience components for explicit variant usage
  * Added logo size options (sm: 32px, md: 40px, lg: 48px) for responsive display across different contexts
  * Updated all platform navigation headers to use appropriate logo variants:
    - Home page: light variant on white/light background
    - TV platform: dark variant on dark gray (#1a1a1a) background
    - Marketplace: light variant on gradient background with proper navigation header
    - Research Portal: light variant on cream/beige background
    - Language Hub: light variant on blue-tinted background
    - Correspondents: light variant on cyan-tinted background
    - True Identity: light variant on emerald-tinted background
    - Admin Portal: light variant on white background with medium size
  * Ensured consistent branding experience across all platforms with contextually appropriate logo visibility
  * Logo variants automatically adapt to ensure maximum contrast and readability on their respective backgrounds
- July 22, 2025. Multi-level admin role system and Interactive Cultural Map enhancement:
  * Implemented comprehensive hierarchical admin role structure with 9 distinct admin types
  * Created role-based access control (RBAC) with granular permissions for each platform
  * Built permission-based admin navigation showing only accessible platforms per admin role
  * Enhanced admin dashboard to display role information, permissions, and platform access details
  * Fixed database schema issues by adding missing columns (platforms, permissions, restrictions)
  * Established super_admin account (blakwears23@gmail.com) with full ecosystem access
  * Updated Interactive Cultural Map with more accurate African continent representation
  * Enhanced map with better geographical features including Horn of Africa, Mediterranean coastline
  * Adjusted regional coordinates and country labels to match accurate map positioning
  * Improved visual representation of Sahara Desert, Congo Basin, and Kalahari Desert regions
```

## User Preferences
```
Preferred communication style: Simple, everyday language.
```