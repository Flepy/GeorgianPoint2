# Georgian Point Restaurant

## Overview

Georgian Point is a modern restaurant website application that showcases authentic Georgian cuisine in Baku, Azerbaijan. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a restaurant website with menu displays, gallery showcases, contact forms, and multilingual support. The website aims to provide an elegant digital presence for the restaurant with interactive features for customers to explore the menu, view gallery images, and contact the restaurant.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Animations**: Framer Motion for smooth UI animations and transitions
- **Internationalization**: react-i18next for multi-language support (English, Russian, Azerbaijani)
- **Component Strategy**: Uses Radix UI primitives for accessible, headless components styled with Tailwind CSS

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database Layer**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Storage Interface**: Abstracted storage layer with both database and in-memory implementations
- **Development Setup**: Vite middleware integration for hot module replacement in development

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon Database serverless platform
- **ORM**: Drizzle ORM with type-safe schema definitions and migrations
- **Schema Design**: Organized around restaurant entities (users, menu items, gallery items, contact requests)
- **Fallback Storage**: In-memory storage implementation for development and testing

### Design System and Theming
- **Color Palette**: Custom Georgian restaurant brand colors (deep black, charcoal, burgundy, gold, cream)
- **Typography**: Playfair Display for headings and Inter for body text
- **Dark Mode**: Default dark theme with CSS custom properties for theming
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

### Content Management
- **Static Data**: Menu items and gallery images defined in TypeScript data files
- **Dynamic Content**: Contact requests and user-generated content stored in database
- **Image Handling**: External image URLs from Unsplash and Pixabay for gallery and menu items

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm** and **drizzle-kit**: Type-safe ORM and database toolkit
- **express**: Web application framework for the backend API
- **react** and **react-dom**: Core React library for UI rendering

### UI and Styling Libraries
- **@radix-ui/react-***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant styling utility
- **framer-motion**: Animation library for React components

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@vitejs/plugin-react**: React support for Vite
- **@replit/vite-plugin-***: Replit-specific development tools

### Utility Libraries
- **@tanstack/react-query**: Server state management and caching
- **react-i18next**: Internationalization framework
- **wouter**: Lightweight routing library
- **date-fns**: Date manipulation utilities
- **nanoid**: Unique ID generation
- **zod**: Runtime type validation

### Asset Sources
- **Unsplash**: High-quality food and restaurant photography
- **Pixabay**: Additional gallery and menu images
- **Google Fonts**: Playfair Display and Inter font families