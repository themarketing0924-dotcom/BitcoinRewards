# replit.md

## Overview

This is a full-stack cashback rewards application built with React/TypeScript frontend and Express.js backend. The application allows users to earn cashback rewards by shopping through partner stores and includes features like daily rewards games, user dashboards, and multi-language support.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Progress (August 19, 2025)

✓ Complete BitBack cashback platform implemented with exact page structure and URLs
✓ Comprehensive 12-language localization system completed 
✓ Profile settings page matches reference images perfectly
✓ Theme toggle system with dark/light modes
✓ Replit Auth system fully configured for login functionality
✓ Multi-language banner welcome messages working across all languages
✓ Korean interface implementation validated by user
✓ Korean-style login page with direct ID/password input implemented
✓ BitBack branding system replacing Kmong throughout login interface
✓ Language-specific content and RTL support for Arabic
✓ Website color scheme integration (blue-based primary colors)
✓ Interactive language selector with 12 language support
✓ Dark/Light mode responsive design for landing page signup elements
✓ Enhanced visual contrast and accessibility across all theme modes
✓ Improved gradient backgrounds and button styling for both themes
✓ Complete dark/light mode integration for all category pages (Stores, Earn, Help, Blog, WalletBalance, DailyStack, Home)
✓ Type safety improvements and LSP error resolution across page components
✓ Consistent theming for loading states, cards, and interactive elements

## System Architecture

The application follows a modern full-stack architecture with clear separation between client and server:

- **Frontend**: React with TypeScript, built using Vite
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Replit Auth with OpenID Connect
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state
- **Internationalization**: react-i18next with 12 language support

## Key Components

### Frontend Structure
- **Client Directory**: Contains all React components, pages, and frontend logic
- **Component Library**: Uses shadcn/ui for consistent design system
- **Routing**: Wouter for client-side routing
- **Pages**: Landing, Dashboard, Stores, Daily Stack, Home
- **Internationalization**: Full i18n support with translation files for 12 languages

### Backend Structure  
- **Server Directory**: Express.js API with TypeScript
- **Database Layer**: Drizzle ORM with PostgreSQL
- **Authentication**: Replit Auth integration with session management
- **API Routes**: RESTful endpoints for stores, transactions, user data
- **Database Seeding**: Automated seeding for stores and categories

### Shared Resources
- **Schema**: Shared TypeScript types and Drizzle schema definitions
- **Type Safety**: End-to-end type safety between frontend and backend

## Data Flow

1. **User Authentication**: Users authenticate via Replit Auth (OpenID Connect)
2. **Session Management**: PostgreSQL-backed session storage with connect-pg-simple
3. **API Communication**: Frontend communicates with backend via REST API
4. **Database Operations**: Drizzle ORM handles all database interactions
5. **State Management**: TanStack Query manages server state with caching

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured for Neon serverless)
- **Drizzle ORM**: Type-safe database operations
- **Connection Pool**: @neondatabase/serverless for connection management

### Authentication
- **OpenID Connect**: Replit's authentication system
- **Passport.js**: Authentication middleware
- **Session Storage**: PostgreSQL-backed sessions

### UI/UX
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless UI components
- **shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library

### Internationalization
- **react-i18next**: React integration for i18next
- **12 Languages**: English, Korean, Spanish, French, German, Japanese, Chinese, Portuguese, Russian, Arabic, Italian, Dutch
- **RTL Support**: Right-to-left language support for Arabic

## Deployment Strategy

### Development
- **Vite Dev Server**: Hot module replacement for frontend development  
- **tsx**: TypeScript execution for backend development
- **Concurrent Development**: Frontend and backend run simultaneously

### Production Build
- **Frontend**: Vite builds static assets to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Static Serving**: Express serves built frontend assets
- **Environment Variables**: Database URL, session secrets, auth configuration

### Key Features
- **Cashback System**: Users earn rewards shopping at partner stores
- **Daily Stack Game**: Daily reward mechanism for user engagement
- **Multi-language Support**: Comprehensive internationalization
- **Responsive Design**: Mobile-first responsive layout
- **Type Safety**: Full TypeScript coverage across the stack
- **Database Migrations**: Drizzle Kit for schema management

The application is designed to be easily deployable to Replit with automatic database provisioning and seamless development-to-production workflow.