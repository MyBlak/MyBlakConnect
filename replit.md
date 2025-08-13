# MyBlak Platform - Replit.md

## Overview
MyBlak is a comprehensive Pan-African cultural platform designed as a full-stack web application. Its purpose is to create a digital ecosystem celebrating African heritage through integrated services including streaming content, a marketplace, language learning resources, research capabilities, and correspondent networks. The platform aims to provide a rich, immersive experience for users to engage with African culture, history, and traditions, fostering community and enabling economic opportunities for African vendors and creators.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
MyBlak is built as a full-stack web application. The frontend uses React 18 with TypeScript, Vite for bundling, Shadcn/ui for UI components (built on Radix UI), Tailwind CSS for styling, Wouter for routing, TanStack Query for state management, and Framer Motion for animations. The backend is developed with Node.js and Express.js, using TypeScript and a RESTful API design. PostgreSQL 16 is used for data persistence, managed with Drizzle ORM and Drizzle Kit for schema migrations.

**Core Architectural Decisions & Features:**
- **Enhanced User System**: Role-based access (buyer/seller/admin) with cultural background tracking.
- **Comprehensive Vendor Profiles**: Includes cultural identity, origin stories, and verification.
- **Advanced Product Schema**: Category-specific fields, cultural tags, tribal origins, and traditional uses for marketplace items.
- **Order Management**: Full fulfillment tracking and commission calculations.
- **Cultural Heritage System**: Integrates reviews, wishlists, analytics, and messaging.
- **Multi-platform Ecosystem**: Features TV (streaming), Marketplace, Language Hub, Research Center, and Correspondents.
- **Admin & Seller Portals**: Comprehensive dashboards with analytics, content management, and role-based access control (9 distinct admin types).
- **Interactive Cultural Map**: SVG map of Africa with geographical features, accurate country placements, and detailed regional cultural information (over 300 ethnic groups, 2100+ languages).
- **Media Management System**: Supports diverse media types (images, videos, audio) with metadata management and cultural origin tagging.
- **Theming**: Dynamic logo variants (light/dark) based on background themes across platforms for consistent branding.

## External Dependencies
- **UI Components**: Radix UI (primitives), Shadcn/ui
- **Database**: Neon Database (serverless PostgreSQL)
- **Validation**: Zod
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Payment Processing**: Stripe
- **Charting**: Recharts (for analytics dashboards)
```