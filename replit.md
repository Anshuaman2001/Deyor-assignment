# Overview

This is a full-stack web application built with React frontend and Express backend, featuring a trip itinerary system. The application uses modern web technologies including TypeScript, Tailwind CSS, and shadcn/ui components for a polished user interface. The backend is configured for PostgreSQL database integration using Drizzle ORM, with a flexible storage abstraction layer that currently uses in-memory storage but can be easily swapped for database persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design tokens and shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds
- **Component System**: Comprehensive shadcn/ui component library with Radix UI primitives

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Storage Pattern**: Abstract storage interface (IStorage) with pluggable implementations
- **Current Storage**: In-memory storage (MemStorage) for development
- **Session Management**: PostgreSQL session store ready (connect-pg-simple)
- **Development**: Hot reload with tsx and custom logging middleware

## Data Storage Solutions
- **Database**: PostgreSQL (configured but not yet connected)
- **ORM**: Drizzle with type-safe schema definitions
- **Migrations**: Drizzle Kit for database schema management
- **Current State**: In-memory storage for immediate development, ready to switch to PostgreSQL

## Authentication and Authorization
- **Schema**: User table with username/password fields defined
- **Storage Interface**: User CRUD operations abstracted through IStorage interface
- **Session Ready**: PostgreSQL session store configured but not yet implemented
- **Security**: Password hashing and session management prepared but not implemented

## External Dependencies
- **Database Provider**: Neon PostgreSQL (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation
- **Form Management**: React Hook Form with Zod validation resolvers
- **Development Tools**: Replit integration for cloud development environment

## Key Design Decisions
- **Modular Storage**: Abstract storage interface allows easy switching between in-memory and database storage
- **Type Safety**: Full TypeScript coverage with Drizzle's type-safe database operations
- **Component Reusability**: shadcn/ui provides consistent, customizable components
- **Development Experience**: Vite + tsx for fast hot reload and development iteration
- **Scalable Architecture**: Ready for database integration while maintaining development velocity with in-memory storage