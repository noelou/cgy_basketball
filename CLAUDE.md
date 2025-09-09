# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue.js 3 basketball player management application for Calgary Basketball. It's a single-page application using Vue 3, Vite, Vue Router, Pinia state management, and Supabase for backend services.

## Development Commands

- `npm install` - Install dependencies
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Architecture

### Frontend Stack
- **Vue 3** with Composition API
- **Vite** as build tool and development server
- **Vue Router** for client-side routing
- **Pinia** for state management
- **Supabase** for authentication and database

### Project Structure
- `src/main.js` - Application entry point, sets up Vue app with Pinia and router
- `src/App.vue` - Root component with router-view
- `src/router/index.js` - Route definitions and auth guards
- `src/stores/` - Pinia stores for state management
  - `session.js` - Authentication state and Supabase auth integration
  - `store.js` - Player data management with CRUD operations
- `src/lib/supabaseClient.js` - Supabase client configuration
- `src/pages/` - Page components for different routes
- `src/layouts/` - Layout components (AuthLayout, MainLayout)
- `src/assets/` - Static assets including CSS

### Authentication Flow
The application uses Supabase authentication with route guards:
- Unauthenticated users are redirected to `/login`
- Authenticated users are redirected from `/login` to `/`
- Session state is managed in Pinia store with automatic auth state listening

### Data Model
The app manages basketball players with CRUD operations through the `cgy_basketball_players_info` Supabase table. The player store handles:
- Fetching all players
- Adding new players
- Removing players
- Loading states and error handling

### Routing Structure
- `/login` - Authentication page (AuthLayout)
- `/` - Home page (MainLayout)
- `/players` - Players list page
- `/players/new` - Add new player form
- `/players/:id/delete` - Delete confirmation page

### State Management
Uses Pinia for:
- Session management (authentication state)
- Player data management (CRUD operations, loading states, errors)

### Path Aliases
The project uses `@/` as an alias for the `src/` directory configured in both Vite and jsconfig.json.