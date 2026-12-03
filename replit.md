# 원혜령 Space Branding Studio Portfolio

## Overview

This is a professional Korean language portfolio website for 원혜령's "스튜디오 이름" (Studio Name), a Space Branding specialist. The project showcases a modern web development stack with React frontend, Express backend, and PostgreSQL database integration. The portfolio is designed to display space branding expertise, architectural projects, and interior design work in an interactive and visually appealing format that reflects the sophisticated nature of space branding work.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth transitions and interactions
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: Hot reload with tsx for TypeScript execution

### Project Structure
```
├── client/           # Frontend React application
├── server/           # Backend Express application
├── shared/           # Shared TypeScript schemas and types
├── migrations/       # Database migration files
└── dist/            # Production build output
```

## Key Components

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Centralized schema definitions in `shared/schema.ts`
- **Current Tables**: Users table with authentication fields
- **Storage Interface**: Abstracted storage layer with both in-memory and database implementations

### UI Components
- **Component Library**: shadcn/ui with Radix UI primitives
- **Design System**: Consistent theming with CSS variables
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: ARIA-compliant components from Radix UI

### Portfolio Sections
- **Navigation**: Smooth scrolling navigation with mobile hamburger menu - updated for Space Branding studio
- **Hero Section**: Animated landing with dark gradient backgrounds emphasizing space branding
- **About**: Professional introduction showcasing 원혜령's journey from architecture to space branding
- **Services**: Animated progress bars showcasing expertise in Architecture & Design, Interior & Design, Branding & Planning
- **Projects**: Showcase of space branding projects including luxury hotels, cafes, and cultural spaces
- **Contact**: Professional contact form with studio information
- **Footer**: Professional footer with studio branding

## Data Flow

### Frontend Data Flow
1. React components use TanStack Query for server state
2. API requests handled through centralized `apiRequest` utility
3. Form state managed with React Hook Form and Zod validation
4. UI state handled with React hooks and context

### Backend Data Flow
1. Express routes handle API endpoints (prefixed with `/api`)
2. Storage interface abstracts database operations
3. Request/response logging middleware for development
4. Error handling middleware for graceful error responses

### Development vs Production
- **Development**: Vite dev server with HMR, in-memory storage fallback
- **Production**: Static file serving, compiled server bundle, PostgreSQL database

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **framer-motion**: Animation library
- **wouter**: Lightweight routing
- **react-hook-form**: Form handling
- **zod**: Schema validation

### UI Dependencies
- **@radix-ui/***: Headless UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for server
- **drizzle-kit**: Database migration tools

## Deployment Strategy

### Replit Configuration
- **Runtime**: Node.js 20 with PostgreSQL 16 module
- **Development**: `npm run dev` starts both frontend and backend
- **Production Build**: Vite builds frontend, esbuild bundles server
- **Port Configuration**: Server on port 5000, external port 80
- **Auto-scaling**: Configured for Replit's autoscale deployment

### Build Process
1. **Frontend**: Vite builds React app to `dist/public`
2. **Backend**: esbuild bundles server to `dist/index.js`
3. **Database**: Drizzle migrations applied via `npm run db:push`

### Environment Variables
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment mode (development/production)
- **ADMIN_PASSWORD**: 관리자 페이지(`/admin`) 로그인 비밀번호. 반드시 환경변수(Replit Secrets)로만 설정하며 코드·문서에 적지 않는다. 값이 없으면 관리자 로그인과 `/api/messages`는 모두 거부된다(503).
- **OPENAI_API_KEY**: 챗봇(OpenAI) 키
- **GMAIL_USER**, **GMAIL_APP_PASSWORD**: 문의 메일 발송용 Gmail 계정과 앱 비밀번호

### Deployment Commands
- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Production**: `npm run start`
- **Type Check**: `npm run check`

## Changelog

```
Changelog:
- June 18, 2025. Initial setup as developer portfolio
- June 18, 2025. Complete transformation to Space Branding studio portfolio for 원혜령
  - Updated branding, colors, and content for professional space branding work
  - Changed navigation from skills/portfolio to services/projects
  - Updated hero section for Space Branding studio messaging
  - Replaced developer content with architecture, interior design, and branding expertise
  - Added professional space branding project examples
  - Updated contact information and studio branding throughout
- June 18, 2025. Enhanced with AI-focused projects and 3D animations
  - Updated projects to showcase AI + Space Branding expertise
  - Added comprehensive 3D animation system with CSS keyframes
  - Implemented glass morphism effects and floating 3D elements
  - Added orbital animations, pulse effects, and geometric shapes
  - Enhanced visual appeal with modern 3D background animations across all sections
- June 18, 2025. Added real project content and modal functionality
  - Integrated actual 가츠중독 project images and details
  - Implemented project detail modal with image gallery
  - Added comprehensive project description with technical details
- July 14, 2025. Implemented functional AI chatbot and premium typography
  - Added fully functional AI chatbot with OpenAI API integration
  - Implemented keyword-based FAQ system for efficient responses
  - Added premium typography system with Korean fonts and gradient effects
  - Enhanced all sections with advanced 3D text effects and micro-interactions
  - Integrated chatbot into main application for real-time customer support
  - Added comprehensive error handling for API quota limitations
- July 14, 2025. Enhanced admin system and UI improvements
  - Implemented admin page with password authentication ([REDACTED / set via ADMIN_PASSWORD env])
  - Added comprehensive message archive system with search and export
  - Improved chatbot UI with "상담" label for better user clarity
  - Removed overlapping UI elements between chatbot and admin functions
  - Added professional admin dashboard with statistics and message management
- July 23, 2025. Domain setup and deployment preparation
  - Changed domain from 이름.kr to ireum.kr for better branding
  - Updated project documentation with new domain information
  - Prepared deployment guide with GitHub backup instructions
- December 3, 2026. Admin authentication moved to the server
  - Removed the hardcoded admin password from the browser bundle (client/src/pages/Admin.tsx)
  - Added POST /api/admin/login, POST /api/admin/logout, GET /api/admin/session (server/admin-auth.ts)
  - /api/messages now requires a valid admin token (was readable by anyone)
  - Admin password is read only from the ADMIN_PASSWORD environment variable; if unset, admin access is refused
```

## User Preferences

```
User Profile: 원혜령, Space Branding specialist
- Name: 원혜령
- Studio: "스튜디오 이름" (Studio Name)
- Domain: ireum.kr
- Background: Architecture major, graduate degree in Space Design (Interior)
- Experience: Architecture firm (공간,정림), Samsung & Shinsegae Interior PM
- Current focus: Space Branding (건축+인테리어+브랜딩)
- Mission: Creating space culture by adding meaning and value to spaces

Preferred communication style: Simple, everyday language.
```