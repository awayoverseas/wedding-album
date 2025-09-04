# Overview

A wedding photo sharing application for Gerardo & Maritza's special day (September 6th, 2025 in Los Lunas, New Mexico). The app allows wedding guests to upload and view photos from the celebration, creating a shared digital gallery of memories. Built as a full-stack web application with a React frontend and Express backend, featuring a clean, elegant design with wedding-themed styling.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React + TypeScript**: Modern React application using functional components and hooks
- **Vite**: Fast build tool and development server with hot module replacement
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: High-quality UI component library built on Radix UI primitives
- **TanStack Query**: Powerful data fetching and caching library for server state management
- **Wouter**: Lightweight client-side routing library
- **React Hook Form**: Form handling with validation using Zod schemas

## Backend Architecture
- **Express.js**: Node.js web framework handling API routes and middleware
- **TypeScript**: Type safety across the entire backend
- **Multer**: File upload middleware for handling photo uploads with validation
- **In-memory storage**: Simple storage implementation using JavaScript Maps (designed to be replaced with database)

## Data Storage Strategy
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **Neon Database**: Cloud PostgreSQL database (configured but not actively used yet)
- **Memory Storage**: Current implementation stores data in-memory during development
- **File System**: Uploaded photos stored locally in uploads directory

## API Design
RESTful API endpoints:
- `GET /api/photos`: Retrieve all photos from the gallery
- `POST /api/photos`: Upload multiple photos with uploader name
- `DELETE /api/photos/:id`: Remove specific photos (implemented in frontend)

## Development Workflow
- **Development**: Hot reloading with Vite dev server proxy
- **Production**: Static file serving with Express
- **Type Safety**: Shared schema definitions between frontend and backend
- **Build Process**: Separate bundling for client (Vite) and server (esbuild)

## UI/UX Design Decisions
- **Wedding Theme**: Pink/rose color scheme with elegant typography
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Architecture**: Modular components with clear separation of concerns
- **Photo Gallery**: Masonry-style grid layout for optimal photo display
- **File Upload**: Drag-and-drop interface with progress indicators and validation

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: Neon database client for PostgreSQL connections
- **drizzle-orm**: Type-safe database ORM for schema definition and queries
- **drizzle-kit**: Database migration and schema management tools

## UI and Styling
- **@radix-ui/***: Headless UI primitives for accessibility and behavior
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Icon library with React components

## File Handling
- **multer**: Express middleware for handling multipart/form-data and file uploads
- **react-dropzone**: React hooks for file drag-and-drop functionality

## Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment
- **tsx**: TypeScript execution engine for development server

## Utilities
- **date-fns**: Date manipulation and formatting library
- **zod**: TypeScript-first schema validation
- **clsx**: Conditional CSS class name utility
- **nanoid**: URL-safe unique ID generator