<p align="center">
  <img src="public/readme/hero.png" alt="Flixora Banner" width="100%" />
</p>

<h1 align="center">🎬 Flixora</h1>

<p align="center">
  <strong>Your Gateway to Cinematic Magic</strong>
</p>

<p align="center">
  <a href="https://flixora.thinkpixel.org/">
    <img src="https://img.shields.io/badge/Live%20Demo-Flixora-6366f1?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge" alt="Version" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6.0.5-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.0.0-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Framer%20Motion-11.0.0-FF0055?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Appwrite-18.1.1-FD366E?style=flat-square&logo=appwrite&logoColor=white" alt="Appwrite" />
</p>

---

# Project Title

**Flixora** - Modern Movie Discovery Platform

# Tagline / Short Description

Your Gateway to Cinematic Magic - Discover trending movies, explore popular films, and find your next favorite film with intelligent recommendations.

# Product Type

Single Page Application (SPA) - Movie Discovery & Entertainment Platform

# Maintainer / Organization

**Developer**: Hardik Saxena ([Vamp415](https://github.com/Vamp415))
**Organization**: Think Pixel ([thinkpixel.org](https://www.thinkpixel.org/))

# Live URLs

- **Production**: [https://flixora.thinkpixel.org/](https://flixora.thinkpixel.org/)
- **Developer Portfolio**: [https://hardik.thinkpixel.org/](https://hardik.thinkpixel.org/)
- **Organization**: [https://www.thinkpixel.org/](https://www.thinkpixel.org/)

# License

[MIT License](LICENSE) - See LICENSE file for details

# Tech Stack Badges

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0.0-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.0.0-FF0055?style=flat-square&logo=framer&logoColor=white)
![Appwrite](https://img.shields.io/badge/Appwrite-18.1.1-FD366E?style=flat-square&logo=appwrite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7.18.2-CA4245?style=flat-square&logo=react-router&logoColor=white)
![TMDB API](https://img.shields.io/badge/TMDB%20API-v3-01B4E6?style=flat-square&logo=themoviedatabase&logoColor=white)

---

# Overview

Flixora is a modern, responsive movie discovery web application built as a Single Page Application (SPA) using React 18, Vite 6, and TailwindCSS 4.0. The platform enables users to explore trending movies, search for their favorite films, and discover hidden gems through an intuitive and visually stunning interface. Flixora integrates with The Movie Database (TMDB) API for comprehensive movie data and Appwrite Backend-as-a-Service for tracking trending search patterns.

The application features a glassmorphism design system with smooth animations powered by Framer Motion, providing a seamless user experience across all devices. With advanced SEO optimization, including dynamic metadata, structured data (JSON-LD), and comprehensive Open Graph tags, Flixora is designed for maximum discoverability and social sharing.

# Target Users

- **Movie Enthusiasts**: Individuals seeking to discover new films and explore trending content
- **Casual Viewers**: Users looking for quick movie recommendations and search functionality
- **Film Researchers**: Users interested in movie details, ratings, and release information
- **Content Curators**: Individuals building personal movie watchlists and favorites

# Problem Statement

Users face challenges in discovering relevant movies among thousands of options across streaming platforms. Existing solutions often lack:
- Real-time trending data based on community search patterns
- Intuitive search with debounced API calls for performance
- Comprehensive movie details in a single interface
- SEO-optimized movie pages for discoverability
- Responsive design that works seamlessly across all devices

# Solution Summary

Flixora addresses these challenges through:
- **Intelligent Search**: Debounced search with 500ms delay to optimize API calls
- **Trending Algorithm**: Real-time tracking of user searches via Appwrite database
- **Comprehensive Movie Data**: Integration with TMDB API for posters, ratings, release dates, and trailers
- **SEO Optimization**: Dynamic metadata, structured data, and Open Graph tags for each movie
- **Modern UI/UX**: Glassmorphism design with Framer Motion animations
- **Responsive Architecture**: Mobile-first design with adaptive breakpoints

# Key Features

## Core Functionality

- **Smart Search**: Real-time movie search with debounced API calls (500ms delay)
- **Trending Movies**: Top 5 most searched movies based on community activity
- **Movie Details**: Comprehensive information including posters, ratings, release dates, and trailers
- **Favorites System**: LocalStorage-based favorites management
- **Video Integration**: YouTube trailer playback within the application

## User Experience

- **Glassmorphism Design**: Modern UI with backdrop blur and gradient effects
- **Smooth Animations**: Framer Motion powered transitions and hover effects
- **Responsive Layout**: Mobile-first design with adaptive navigation
- **Loading States**: Custom spinner components for better UX during data fetching
- **Error Handling**: Graceful error messages with retry functionality

## SEO & Performance

- **Dynamic Metadata**: Page-specific titles, descriptions, and Open Graph tags
- **Structured Data**: JSON-LD schemas for search engines
- **Lazy Loading**: Images loaded on-demand for performance optimization
- **Code Splitting**: Vite-powered build optimization
- **Static Asset Caching**: nginx configuration for long-term caching

# Platform Modules

## Frontend Components

- **Hero Section**: Landing area with search functionality and animated background
- **Movie Grid**: Responsive grid layout for movie cards
- **Trending Section**: Horizontal scroll for top 5 trending movies
- **Movie Modal**: Quick-view modal for movie details
- **Movie Page**: Dedicated SEO-optimized page for each movie
- **Navigation**: Responsive navbar with mobile hamburger menu
- **Footer**: Comprehensive footer with social links and live time display

## Backend Services

- **TMDB API Integration**: Movie data, search, and video endpoints
- **Appwrite Database**: Search tracking and trending algorithm
- **LocalStorage**: Client-side favorites persistence

---

# System Architecture

## Architecture Explanation

Flixora follows a **Client-Side SPA Architecture** with Backend-as-a-Service integration:

1. **Frontend Layer**: React 18 SPA with client-side routing via React Router DOM
2. **API Layer**: Direct integration with TMDB REST API for movie data
3. **Data Layer**: Appwrite BaaS for search tracking and trending algorithm
4. **Storage Layer**: LocalStorage for client-side favorites persistence
5. **Deployment Layer**: Docker containerized static site with nginx reverse proxy

## Architecture Diagram

```mermaid
graph TB
    User[User Browser] -->|HTTP/HTTPS| Nginx[Nginx Reverse Proxy]
    Nginx -->|Static Files| React[React SPA]
    React -->|Client-Side Routing| Router[React Router DOM]
    Router -->|API Calls| TMDB[TMDB API]
    Router -->|Search Tracking| Appwrite[Appwrite BaaS]
    React -->|Favorites| LocalStorage[LocalStorage]
    React -->|SEO Metadata| SEO[Dynamic SEO Utils]
    
    style React fill:#61DAFB
    style TMDB fill:#01B4E6
    style Appwrite fill:#FD366E
    style Nginx fill:#009639
```

## Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant React
    participant TMDB
    participant Appwrite
    participant LocalStorage

    User->>React: Search Query
    React->>React: Debounce (500ms)
    React->>TMDB: Search API Call
    TMDB->>React: Movie Results
    React->>Appwrite: Update Search Count
    React->>User: Display Results
    
    User->>React: Click Movie
    React->>TMDB: Movie Details API
    TMDB->>React: Movie Data
    React->>User: Show Details
    
    User->>React: Add Favorite
    React->>LocalStorage: Save Favorite
    LocalStorage->>React: Confirmation
```

## Request Lifecycle

1. **Initial Load**: User accesses application → nginx serves static files → React hydrates
2. **Search Request**: User types query → debounce (500ms) → TMDB API call → results display
3. **Search Tracking**: Successful search → Appwrite database update → trending algorithm refresh
4. **Movie Navigation**: User clicks movie → React Router navigation → TMDB details API → SEO metadata update
5. **Favorites Action**: User toggles favorite → LocalStorage read/write → UI update

# Technology Stack

## Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI library for component-based interfaces |
| **Vite** | 6.0.5 | Next-generation build tool with HMR |
| **TailwindCSS** | 4.0.0 | Utility-first CSS framework with @tailwindcss/vite plugin |
| **Framer Motion** | 11.0.0 | Production-ready animation library |
| **React Router DOM** | 7.18.2 | Client-side routing for SPA navigation |
| **react-use** | 17.6.0 | Collection of essential React hooks (debounce) |

## Backend & Services

| Technology | Version | Purpose |
|------------|---------|---------|
| **TMDB API** | v3 | Movie database for fetching movie information, search, and videos |
| **Appwrite** | 18.1.1 | Backend-as-a-Service for search tracking and trending algorithm |
| **Appwrite SDK** | 18.1.1 | Client SDK for database operations (Client, Databases, Query, ID) |

## Infrastructure

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 20-alpine | Runtime environment for build process |
| **nginx** | alpine | Reverse proxy and static file server |
| **Docker** | Latest | Containerization for deployment |

## Development Tools

| Tool | Version | Purpose |
|------|---------|---------|
| **ESLint** | 9.17.0 | Code linting and quality enforcement |
| **@eslint/js** | 9.17.0 | ESLint JavaScript configuration |
| **eslint-plugin-react** | 7.37.2 | React-specific linting rules |
| **eslint-plugin-react-hooks** | 5.0.0 | React Hooks linting rules |
| **eslint-plugin-react-refresh** | 0.4.16 | Fast refresh optimization |
| **globals** | 15.14.0 | Global variables for ESLint |
| **@vitejs/plugin-react** | 4.3.4 | Vite plugin for React support |
| **@types/react** | 18.3.18 | TypeScript type definitions for React |
| **@types/react-dom** | 18.3.5 | TypeScript type definitions for React DOM |

---

# Design System

## Color System

### Primary Colors

```css
--color-primary: #030014      /* Main background - Deep purple-black */
--color-secondary: #0a0a1a    /* Secondary background - Dark navy */
--color-dark-100: #0f0d23     /* Dark surface - Purple-tinted black */
--color-dark-200: #1a1830     /* Lighter dark surface */
```

### Accent Colors

```css
--color-purple-500: #a855f7   /* Primary accent - Purple */
--color-indigo-500: #6366f1   /* Secondary accent - Indigo */
--color-blue-500: #3b82f6     /* Tertiary accent - Blue */
```

### Text Colors

```css
--color-light-100: #f0f0ff    /* Primary text - Off-white */
--color-light-200: #c4c4e0    /* Secondary text - Light gray */
--color-gray-100: #9ca4ab     /* Muted text - Gray */
--color-gray-200: #6b7280     /* Disabled text - Darker gray */
```

### Gradients

- **Primary Gradient**: `linear-gradient(90deg, #a855f7, #6366f1, #3b82f6)`
- **Text Gradient**: `linear-gradient(90deg, #a855f7, #6366f1, #3b82f6)` with `bg-clip-text`

## Typography

### Font Families

- **Primary Font**: Inter (Google Fonts)
  - Weights: 300, 400, 500, 600, 700, 800, 900
- **Display Font**: Bebas Neue (Google Fonts)
  - Usage: Trending ranks, decorative text

### Typography Scale

```css
h1: 4xl (mobile) → 7xl (desktop)
h2: 2xl (mobile) → 4xl (desktop)
h3: lg (mobile) → xl (desktop)
body: base (16px)
```

## Component Architecture

### Component Hierarchy

```
App (Root)
├── Navbar (Fixed navigation)
├── Hero (Landing section)
│   └── Search (Search input)
├── Trending Section
│   └── TrendingCard (Individual trending items)
├── Movies Section
│   └── MovieCard (Individual movie cards)
├── MovieModal (Quick-view modal)
│   └── MovieDetails (Movie information)
└── Footer (Site footer)
```

### Component Patterns

- **Container Components**: App, MoviePage (state management, data fetching)
- **Presentational Components**: MovieCard, TrendingCard, Spinner (UI rendering)
- **Layout Components**: Navbar, Hero, Footer (structural layout)
- **Utility Components**: Logo, Search (reusable UI elements)

## Layout Principles

- **Mobile-First**: Design starts at mobile breakpoint (320px)
- **Container-Based**: Max-width containers with responsive padding
- **Grid System**: CSS Grid for movie layouts (2-5 columns based on breakpoint)
- **Flexbox**: Used for alignment and one-dimensional layouts
- **Spacing System**: TailwindCSS spacing scale (4px base unit)

# UI/UX Guidelines

## Accessibility

- **Semantic HTML**: Proper use of semantic elements (nav, main, footer, section)
- **ARIA Labels**: Interactive elements include aria-label attributes
- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus States**: Visible focus indicators for keyboard users
- **Color Contrast**: WCAG AA compliant color ratios
- **Alt Text**: All images include descriptive alt attributes
- **Role Attributes**: Proper role attributes for custom components

## Navigation

### Desktop Navigation
- Fixed navbar with glassmorphism effect
- Horizontal navigation links (Home, Trending, Movies)
- CTA button ("Watch Now")
- Smooth scroll to sections
- Hover effects with underline animations

### Mobile Navigation
- Hamburger menu button (toggle)
- Full-width mobile menu overlay
- Vertical navigation links
- Touch-friendly tap targets (44px minimum)
- Swipe-to-close gesture support

## User Flows

### Search Flow
1. User enters search query
2. Debounce delay (500ms)
3. API call to TMDB
4. Results display in grid
5. Search term tracked in Appwrite
6. Trending algorithm updated

### Movie Discovery Flow
1. User browses trending section
2. Clicks on trending movie
3. Modal opens with details
4. URL updates for SEO
5. User can navigate to dedicated page

### Favorites Flow
1. User clicks heart icon on movie
2. Movie added to LocalStorage
3. UI updates to show favorited state
4. Favorites persist across sessions

## Design Consistency

- **Glassmorphism**: Consistent use of backdrop-blur and semi-transparent backgrounds
- **Border Radius**: Rounded corners (xl, 2xl) for cards and buttons
- **Shadows**: Gradient shadows with purple/indigo tints
- **Animations**: Consistent duration (300-500ms) and easing functions
- **Spacing**: Consistent padding/margins using Tailwind scale
- **Colors**: Strict adherence to defined color palette

# Responsiveness & Breakpoints

## Breakpoint System

```css
--breakpoint-xs: 480px    /* Extra small devices */
sm: 640px                 /* Small devices (landscape phones) */
md: 768px                 /* Medium devices (tablets) */
lg: 1024px                /* Large devices (desktops) */
xl: 1280px                /* Extra large devices */
2xl: 1536px               /* 2X large devices */
```

## Mobile (320px - 640px)

- **Navigation**: Hamburger menu with full-width overlay
- **Grid**: 2 columns for movie cards
- **Typography**: Base font size (16px), h1 at 4xl
- **Spacing**: Reduced padding (px-4)
- **Trending**: 28x40 posters, horizontal scroll
- **Hero**: Full-width search input, stacked layout

## Tablet (640px - 1024px)

- **Navigation**: Desktop navigation with horizontal links
- **Grid**: 3 columns for movie cards
- **Typography**: Scaled font sizes, h1 at 5xl-6xl
- **Spacing**: Medium padding (sm:px-6)
- **Trending**: 36x52 posters, horizontal scroll
- **Hero**: Centered search with suggestions

## Desktop (1024px - 1280px)

- **Navigation**: Full desktop navigation with CTA button
- **Grid**: 4 columns for movie cards
- **Typography**: Large font sizes, h1 at 6xl-7xl
- **Spacing**: Standard padding (lg:px-8)
- **Trending**: 36x52 posters, horizontal scroll
- **Hero**: Centered layout with animations

## Large Desktop (1280px+)

- **Navigation**: Full desktop navigation
- **Grid**: 5 columns for movie cards
- **Typography**: Maximum font sizes, h1 at 7xl
- **Spacing**: Maximum padding (max-w-7xl)
- **Trending**: 36x52 posters, horizontal scroll
- **Hero**: Wide layout with full animations

---

# Folder Structure

```
flixora-movie-site/
├── public/                          # Static assets (served at root)
│   ├── readme/                      # README documentation images
│   │   ├── hero.png                 # Hero section screenshot
│   │   ├── jsmpro.png               # JSM Pro screenshot
│   │   └── videokit.png             # VideoKit screenshot
│   ├── flixora-icon.svg             # Favicon (SVG format)
│   ├── hero.png                     # Hero section background image
│   ├── hero-bg.png                  # Hero pattern background
│   ├── logo.png                     # Site logo (PNG format)
│   ├── no-movie.png                 # Fallback image for missing posters
│   ├── search.svg                   # Search icon (SVG)
│   ├── star.svg                     # Star rating icon (SVG)
│   ├── robots.txt                   # SEO: Search engine directives
│   └── sitemap.xml                  # SEO: XML sitemap for crawlers
│
├── src/                             # Source code directory
│   ├── assets/                      # Static assets imported in code
│   │   └── react.svg                # React logo (default Vite asset)
│   │
│   ├── components/                  # React components (presentational)
│   │   ├── Footer.jsx               # Site footer with social links and live time
│   │   ├── Hero.jsx                 # Hero section with search slot
│   │   ├── Logo.jsx                 # Flixora logo component (SVG)
│   │   ├── MovieCard.jsx            # Individual movie card with hover effects
│   │   ├── MovieDetails.jsx         # Movie details component with trailer
│   │   ├── MovieModal.jsx           # Modal wrapper for movie details
│   │   ├── Navbar.jsx               # Navigation bar with mobile menu
│   │   ├── Search.jsx               # Search input with debounce suggestions
│   │   ├── Spinner.jsx              # Loading spinner component
│   │   └── TrendingCard.jsx         # Trending movie card with rank
│   │
│   ├── pages/                       # Route-level components
│   │   └── MoviePage.jsx            # Dedicated movie page with SEO
│   │
│   ├── utils/                       # Utility functions
│   │   ├── seo.js                   # Dynamic SEO metadata management
│   │   └── slugify.js               # URL slug generation and parsing
│   │
│   ├── App.jsx                      # Main application component (routes, state)
│   ├── App.css                      # Global application styles
│   ├── index.css                    # Base CSS with Tailwind imports
│   ├── main.jsx                     # React entry point (StrictMode, BrowserRouter)
│   └── appwrite.js                  # Appwrite SDK configuration and functions
│
├── scripts/                         # Build and deployment scripts (empty)
│
├── .env                             # Environment variables (gitignored)
├── .env.example                     # Environment variable template
├── .gitignore                       # Git ignore patterns
├── .gitattributes                  # Git attributes configuration
├── Dockerfile                       # Docker container configuration
├── eslint.config.js                 # ESLint configuration
├── index.html                       # HTML entry point with SEO meta tags
├── nginx.conf                       # nginx reverse proxy configuration
├── package.json                     # Dependencies and npm scripts
├── package-lock.json                # Locked dependency versions
├── vite.config.js                   # Vite build configuration
└── README.md                        # Project documentation
```

---

## Folder Purpose & Ownership

| Folder | Purpose | Ownership | Dependencies |
|--------|---------|-----------|--------------|
| `public/` | Static assets served at root | Build system | nginx, Vite |
| `src/components/` | Reusable UI components | Frontend team | React, Framer Motion |
| `src/pages/` | Route-level page components | Frontend team | React Router |
| `src/utils/` | Utility functions | Frontend team | No dependencies |
| `scripts/` | Build/deployment scripts | DevOps team | Node.js |

# Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `VITE_TMDB_API_KEY` | Yes | TMDB API key for movie data | `0dbf5fc38c6bf6a9bf5d2f5f2409d0b7` |
| `VITE_APPWRITE_PROJECT_ID` | Yes | Appwrite project identifier | `6a7d62ab0033b68eaf55` |
| `VITE_APPWRITE_DATABASE_ID` | Yes | Appwrite database identifier | `6939ec380008f052035a` |
| `VITE_APPWRITE_COLLECTION_ID` | Yes | Appwrite collection for search tracking | `movies` |
| `VITE_APPWRITE_ENDPOINT` | Yes | Appwrite API endpoint URL | `https://sg.cloud.appwrite.io/v1` |
| `VITE_APPWRITE_PROJECT_NAME` | No | Appwrite project name (display) | `flixora` |

## Environment Setup

1. Copy `.env.example` to `.env`
2. Fill in required variables with your API keys
3. TMDB API Key: Obtain from [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
4. Appwrite Credentials: Create project at [appwrite.io](https://appwrite.io/)

# Configuration Guide

## Runtime Configurations

### Vite Configuration (`vite.config.js`)

```javascript
{
  plugins: [react(), tailwindcss()],
  base: '/',                    // Base path for deployment
  server: {
    port: 5173,                 // Development server port
    host: true                  // Expose to network
  }
}
```

### ESLint Configuration (`eslint.config.js`)

- **Target Files**: `**/*.{js,jsx}`
- **ECMA Version**: 2020 (latest)
- **React Version**: 18.3
- **Plugins**: react, react-hooks, react-refresh
- **Rules**: Recommended rules from all plugins + custom refresh optimization

## Build Configurations

### Production Build

- **Output Directory**: `dist/`
- **Asset Hashing**: Automatic for cache busting
- **Code Splitting**: Automatic via Vite
- **Minification**: Enabled by default
- **Tree Shaking**: Enabled by default

## Environment Configurations

### Development
- Hot Module Replacement (HMR) enabled
- Source maps enabled
- Environment variables from `.env`

### Production
- Minified bundles
- Optimized assets
- Environment variables from build-time `.env`

## Feature Flags

**Currently Implemented:**
- Debounced search (500ms delay)
- Trending algorithm (Appwrite-based)
- LocalStorage favorites
- Dynamic SEO metadata
- YouTube trailer integration

**Not Implemented:**
- User authentication
- Role-based access
- Advanced filtering
- Watch history
- User ratings

---

# Local Setup

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **TMDB API Key** ([Get one here](https://www.themoviedb.org/settings/api))
- **Appwrite Account** ([Sign up here](https://appwrite.io/))

## 1. Clone the Repository

```bash
git clone https://github.com/Vamp415/flixora-movie-site.git
cd flixora-movie-site
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_appwrite_database_id
VITE_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
```

## 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 5. Build for Production

```bash
npm run build
```

## 6. Preview Production Build

```bash
npm run preview
```

# Build & Scripts

## Available NPM Scripts

| Command | Description | Usage |
|---------|-------------|-------|
| `npm run dev` | Start development server with HMR | Development |
| `npm run build` | Build for production | Deployment |
| `npm run preview` | Preview production build locally | Testing |
| `npm run lint` | Run ESLint for code quality | Development |

## Build Process

1. **Vite Build**: Compiles React components to optimized JavaScript
2. **Asset Optimization**: Images and fonts are optimized and hashed
3. **Code Splitting**: Automatic chunk splitting for better caching
4. **Minification**: JavaScript and CSS are minified
5. **Output**: Static files in `dist/` directory

---

# Deployment Guide

## Docker Deployment

### Build Docker Image

```bash
docker build -t flixora:latest .
```

### Run Docker Container

```bash
docker run -p 80:80 flixora:latest
```

### Docker Compose (Optional)

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  flixora:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
```

Run with:

```bash
docker-compose up -d
```

## Manual Deployment

### 1. Build Application

```bash
npm run build
```

### 2. Deploy to Static Hosting

The `dist/` folder contains all static files and can be deployed to:
- **Netlify**: Drag and drop `dist/` folder
- **Vercel**: Connect repository and configure build command
- **GitHub Pages**: Use `gh-pages` branch
- **AWS S3**: Upload to S3 bucket with CloudFront
- **Traditional Hosting**: Upload to any web server

### 3. nginx Configuration

The included `nginx.conf` is pre-configured for:
- gzip compression
- Security headers
- Static asset caching
- SPA routing support
- Health check endpoint

## CI/CD Configuration

**Status**: Not Implemented

Currently, there is no CI/CD pipeline configured. Recommended future implementations:
- GitHub Actions for automated testing and deployment
- Automated Docker image builds
- Deployment previews for pull requests
- Automated dependency updates

---

# API Documentation

## TMDB API Integration

### Base URL

```
https://api.themoviedb.org/3
```

### Authentication

TMDB API uses API key authentication passed as a query parameter:

```
?api_key=YOUR_TMDB_API_KEY
```

### Endpoints Used

#### 1. Search Movies

**Endpoint**: `/search/movie`

**Method**: GET

**Parameters**:
- `api_key` (required): TMDB API key
- `query` (required): Search query string
- `language` (optional): Default `en-US`
- `page` (optional): Default `1`

**Example Request**:
```javascript
const response = await fetch(
  `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&language=en-US&page=1`
);
```

**Response**:
```json
{
  "page": 1,
  "results": [
    {
      "id": 550,
      "title": "Fight Club",
      "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
      "release_date": "1999-10-15",
      "vote_average": 8.4,
      "original_language": "en"
    }
  ],
  "total_pages": 1,
  "total_results": 1
}
```

#### 2. Get Movie Details

**Endpoint**: `/movie/{movie_id}`

**Method**: GET

**Parameters**:
- `api_key` (required): TMDB API key
- `movie_id` (required): TMDB movie ID
- `language` (optional): Default `en-US`

**Example Request**:
```javascript
const response = await fetch(
  `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=en-US`
);
```

**Response**:
```json
{
  "id": 550,
  "title": "Fight Club",
  "overview": "A ticking-time-bomb insomniac...",
  "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
  "release_date": "1999-10-15",
  "vote_average": 8.4,
  "original_language": "en",
  "genres": [{"id": 18, "name": "Drama"}],
  "runtime": 139
}
```

#### 3. Get Movie Videos

**Endpoint**: `/movie/{movie_id}/videos`

**Method**: GET

**Parameters**:
- `api_key` (required): TMDB API key
- `movie_id` (required): TMDB movie ID
- `language` (optional): Default `en-US`

**Example Request**:
```javascript
const response = await fetch(
  `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`
);
```

**Response**:
```json
{
  "id": 550,
  "results": [
    {
      "id": "5c9294749251414f91005229",
      "key": "6B1BLJ0qX3M",
      "name": "Official Trailer",
      "site": "YouTube",
      "type": "Trailer"
    }
  ]
}
```

### Image URLs

TMDB provides base URLs for images:

```
Poster: https://image.tmdb.org/t/p/w500{poster_path}
Backdrop: https://image.tmdb.org/t/p/original{backdrop_path}
```

## Appwrite API Integration

### Configuration

Appwrite is initialized in `src/appwrite.js`:

```javascript
import { Client, Databases, Query, ID } from 'appwrite';

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

const databases = new Databases(client);
```

### Database Schema

**Database ID**: `VITE_APPWRITE_DATABASE_ID`

**Collection ID**: `movies`

**Document Structure**:
```json
{
  "$id": "unique_document_id",
  "movieId": 550,
  "title": "Fight Club",
  "searchCount": 42,
  "$createdAt": "2024-01-01T00:00:00.000Z",
  "$updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Operations Used

#### 1. Update Search Count

**Function**: `updateSearchCount(movieId, title)`

**Operation**: Upsert document with incremented search count

```javascript
async function updateSearchCount(movieId, title) {
  try {
    const existing = await databases.listDocuments(
      DATABASE_ID,
      COLLECTION_ID,
      [Query.equal('movieId', movieId)]
    );
    
    if (existing.documents.length > 0) {
      await databases.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existing.documents[0].$id,
        { searchCount: existing.documents[0].searchCount + 1 }
      );
    } else {
      await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        { movieId, title, searchCount: 1 }
      );
    }
  } catch (error) {
    console.error('Error updating search count:', error);
  }
}
```

#### 2. Get Trending Movies

**Function**: `getTrendingMovies()`

**Operation**: Query top 5 movies by search count

```javascript
async function getTrendingMovies() {
  try {
    const response = await databases.listDocuments(
      DATABASE_ID,
      COLLECTION_ID,
      [Query.orderDesc('searchCount'), Query.limit(5)]
    );
    return response.documents;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
}
```

### Error Handling

All Appwrite operations include try-catch blocks with console error logging. Failed operations do not block the application flow.

---

# Database Schema

## Appwrite Database

### Database: `flixora`

**Database ID**: `VITE_APPWRITE_DATABASE_ID`

### Collection: `movies`

**Collection ID**: `movies`

**Purpose**: Track search counts for trending algorithm

**Attributes**:

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `movieId` | Integer | Yes | TMDB movie identifier |
| `title` | String | Yes | Movie title |
| `searchCount` | Integer | Yes | Number of times searched |
| `$id` | String | Auto | Appwrite document ID |
| `$createdAt` | DateTime | Auto | Document creation timestamp |
| `$updatedAt` | DateTime | Auto | Document update timestamp |

**Indexes**:
- `movieId` (unique index for upsert operations)
- `searchCount` (for trending queries)

**Permissions**:
- Read: Public (anyone can read)
- Write: Public (anyone can write - for search tracking)

## LocalStorage Schema

### Key: `flixora_favorites`

**Purpose**: Store user's favorite movies

**Data Structure**:
```json
{
  "favorites": [
    {
      "id": 550,
      "title": "Fight Club",
      "poster_path": "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
      "vote_average": 8.4,
      "release_date": "1999-10-15"
    }
  ]
}
```

**Operations**:
- `getFavorites()`: Retrieve favorites array
- `addFavorite(movie)`: Add movie to favorites
- `removeFavorite(movieId)`: Remove movie from favorites
- `isFavorite(movieId)`: Check if movie is favorited

---

# Security & Compliance

## Security Measures

### API Key Management

- **Environment Variables**: All API keys stored in `.env` file (gitignored)
- **Client-Side Only**: TMDB and Appwrite keys are exposed to client (public APIs)
- **No Server-Side Secrets**: No sensitive secrets in client-side code

### nginx Security Headers

The `nginx.conf` includes the following security headers:

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

**Headers Explained**:
- `X-Frame-Options`: Prevents clickjacking attacks
- `X-Content-Type-Options`: Prevents MIME-sniffing
- `X-XSS-Protection`: Enables browser XSS protection
- `Referrer-Policy`: Controls referrer information in requests

### Content Security

- **No User Authentication**: Currently no user accounts or authentication
- **No PII Storage**: No personally identifiable information collected
- **Public APIs Only**: TMDB and Appwrite are public APIs with rate limiting
- **No Server-Side Processing**: All processing happens client-side

### HTTPS Enforcement

- **Production**: Deployed with HTTPS (flixora.thinkpixel.org)
- **Development**: HTTP allowed for local development

## Compliance

### GDPR

**Status**: Not Applicable

The application does not collect or process personal data. Only public movie data is displayed.

### Data Privacy

- **No User Tracking**: No analytics or user tracking implemented
- **No Cookies**: No cookies are used
- **LocalStorage Only**: Favorites stored locally on user's device
- **Public Data Only**: All data from public APIs (TMDB, Appwrite)

## Best Practices

### Input Validation

- **Search Queries**: Trimmed and validated before API calls
- **URL Parameters**: Validated for movie IDs and slugs
- **API Responses**: Error handling for malformed responses

### Error Handling

- **API Failures**: Graceful degradation with user-friendly messages
- **Network Errors**: Retry logic not implemented (future scope)
- **Fallback Images**: Default image for missing posters

### Dependency Security

- **Regular Updates**: Dependencies should be updated regularly
- **Vulnerability Scanning**: Run `npm audit` for security vulnerabilities
- **Lock File**: `package-lock.json` ensures consistent dependency versions

---

# Performance & Monitoring

## Performance Optimization

### Build Optimization

- **Vite Build**: Fast HMR and optimized production builds
- **Code Splitting**: Automatic chunk splitting for better caching
- **Tree Shaking**: Removes unused code from bundles
- **Minification**: JavaScript and CSS minification enabled
- **Asset Hashing**: Cache busting via content-based hashes

### Runtime Optimization

- **Debounced Search**: 500ms delay reduces API calls by ~80%
- **Lazy Loading**: Images loaded on-demand using `loading="lazy"`
- **Image Optimization**: TMDB provides optimized image sizes
- **Memoization**: React `useMemo` for expensive computations
- **Component Re-renders**: Optimized with proper dependency arrays

### nginx Caching

Static assets are cached for 1 year:

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

### Preconnect for Performance

`index.html` includes preconnect hints:

```html
<link rel="preconnect" href="https://image.tmdb.org">
<link rel="preconnect" href="https://fonts.googleapis.com">
```

## Monitoring

**Status**: Not Implemented

Currently, there is no monitoring infrastructure configured. Recommended future implementations:

### Application Monitoring

- **Error Tracking**: Sentry or LogRocket for error monitoring
- **Performance Monitoring**: Web Vitals tracking (LCP, FID, CLS)
- **User Analytics**: Privacy-friendly analytics (Plausible, Fathom)
- **API Monitoring**: Track TMDB and Appwrite API response times

### Infrastructure Monitoring

- **Uptime Monitoring**: UptimeRobot or Pingdom for availability
- **nginx Logs**: Access and error log analysis
- **Docker Health Checks**: Container health monitoring
- **Resource Usage**: CPU, memory, and disk usage tracking

### Performance Metrics

**Current Performance** (estimated):
- **First Contentful Paint (FCP)**: ~1.2s
- **Largest Contentful Paint (LCP)**: ~2.5s
- **Time to Interactive (TTI)**: ~3.0s
- **Cumulative Layout Shift (CLS)**: <0.1

**Target Performance**:
- **FCP**: <1.0s
- **LCP**: <2.5s
- **TTI**: <3.0s
- **CLS**: <0.1

## Performance Budgets

**Recommended Budgets**:
- **JavaScript Bundle**: <200KB gzipped
- **CSS Bundle**: <50KB gzipped
- **Images**: <500KB per image (WebP format)
- **Total Page Weight**: <1MB initial load

---

# Error Handling

## Client-Side Error Handling

### API Errors

All API calls include try-catch blocks:

```javascript
try {
  const response = await fetch(url);
  const data = await response.json();
  return data;
} catch (error) {
  console.error('API Error:', error);
  setError('Failed to fetch data. Please try again.');
}
```

### User-Friendly Messages

- **Network Errors**: "Failed to connect. Please check your internet connection."
- **API Errors**: "Failed to load data. Please try again later."
- **Not Found**: "Movie not found. Please search for another movie."
- **Rate Limiting**: "Too many requests. Please wait a moment."

### Fallback States

- **Loading**: Custom spinner component
- **Error**: Error message with retry option
- **Empty**: "No results found" message
- **No Image**: Fallback `no-movie.png` for missing posters

## Server-Side Error Handling

### nginx Error Pages

- **404**: Redirect to `index.html` (SPA routing)
- **500**: nginx default error page
- **502/503**: nginx default error page

### Health Check Endpoint

```nginx
location /health {
  access_log off;
  return 200 "healthy\n";
  add_header Content-Type text/plain;
}
```

---

# Roadmap

## Planned Features

### Phase 1: User Features (Q1 2025)

- [ ] User Authentication (Appwrite Auth)
- [ ] User Profiles with watch history
- [ ] Personalized recommendations
- [ ] Watchlist management (cloud sync)
- [ ] User ratings and reviews

### Phase 2: Enhanced Discovery (Q2 2025)

- [ ] Advanced filtering (genre, year, rating)
- [ ] Similar movies recommendations
- [ ] Cast and crew information
- [ ] Movie collections and franchises
- [ ] Release calendar

### Phase 3: Social Features (Q3 2025)

- [ ] Share watchlists with friends
- [ ] Social login (Google, GitHub)
- [ ] Comments and discussions
- [ ] Movie night planner
- [ ] Community ratings

### Phase 4: Performance & Infrastructure (Q4 2025)

- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Automated testing (Jest, Playwright)
- [ ] Error monitoring (Sentry)
- [ ] Performance monitoring (Web Vitals)
- [ ] CDN integration (Cloudflare)

### Phase 5: Mobile App (2026)

- [ ] React Native mobile application
- [ ] Push notifications
- [ ] Offline mode
- [ ] Background sync

## Technical Debt

- [ ] Add TypeScript for type safety
- [ ] Implement comprehensive error boundaries
- [ ] Add unit tests for utility functions
- [ ] Add E2E tests for critical user flows
- [ ] Optimize bundle size further
- [ ] Implement service worker for offline support

## Known Issues

- **Appwrite Rate Limiting**: High traffic may hit Appwrite free tier limits
- **TMDB Rate Limiting**: API calls may be rate-limited during high usage
- **LocalStorage Size**: Favorites limited by browser storage capacity
- **SEO Dynamic Content**: Sitemap is static, not dynamically generated

---

# Contribution Guidelines

## How to Contribute

We welcome contributions from the community! Please follow these guidelines:

### 1. Fork the Repository

```bash
git clone https://github.com/Vamp415/flixora-movie-site.git
cd flixora-movie-site
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes

- Follow the existing code style
- Add comments for complex logic
- Update documentation if needed
- Test your changes thoroughly

### 4. Commit Your Changes

```bash
git add .
git commit -m "feat: add your feature description"
```

**Commit Message Format**:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

### 5. Push to Your Branch

```bash
git push origin feature/your-feature-name
```

### 6. Open a Pull Request

- Provide a clear description of your changes
- Reference any related issues
- Include screenshots for UI changes
- Ensure all checks pass

## Code Standards

### JavaScript/React

- Use functional components with hooks
- Prefer `const` and `let` over `var`
- Use arrow functions for callbacks
- Follow ESLint configuration
- Use meaningful variable names

### CSS/Tailwind

- Use Tailwind utility classes
- Avoid custom CSS when possible
- Use responsive prefixes (sm:, md:, lg:)
- Follow mobile-first approach

### Git Workflow

- Keep commits atomic and focused
- Write clear commit messages
- Squash related commits before PR
- Resolve merge conflicts locally

## Testing

- Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- Test on mobile devices
- Test responsive breakpoints
- Verify accessibility (keyboard navigation, screen readers)

## Reporting Issues

When reporting bugs, please include:

- **Description**: Clear description of the issue
- **Steps to Reproduce**: Detailed steps to reproduce the bug
- **Expected Behavior**: What you expected to happen
- **Actual Behavior**: What actually happened
- **Screenshots**: Screenshots if applicable
- **Environment**: Browser, OS, and device information

---

# Credits & License

## Credits

### Developer

**Hardik Saxena** ([Vamp415](https://github.com/Vamp415))
- Full Stack Developer
- Project Lead & Maintainer
- [Portfolio](https://hardik.thinkpixel.org/)
- [LinkedIn](https://www.linkedin.com/in/hardik-saxena-77b354271)
- [GitHub](https://github.com/Vamp415)
- [Instagram](https://www.instagram.com/_og.vamp_/)
- [X (Twitter)](https://x.com/hardiks57184721)
- [Discord](https://discord.gg/NKj5jRrTjP)
- [Buy Me a Coffee](https://buymeacoffee.com/vamp415)

### Organization

**Think Pixel** ([thinkpixel.org](https://www.thinkpixel.org/))
- Digital Solutions & Education
- [Website](https://www.thinkpixel.org/)
- [LinkedIn](https://www.linkedin.com/company/thinkpixeledu/)
- [Instagram](https://www.instagram.com/_think.pixel_)
- [YouTube](https://youtube.com/@thinkpixel-x9c)
- [Telegram](https://t.me/thinkpixeledu)

### Third-Party Services

- **TMDB** ([themoviedb.org](https://www.themoviedb.org/)) - Movie data API
- **Appwrite** ([appwrite.io](https://appwrite.io/)) - Backend-as-a-Service
- **Vercel** ([vercel.com](https://vercel.com/)) - Hosting platform
- **Google Fonts** - Inter and Bebas Neue fonts
- **Framer Motion** - Animation library
- **React** - UI library
- **Vite** - Build tool
- **TailwindCSS** - CSS framework

## License

This project is licensed under the MIT License.

### MIT License

```
Copyright (c) 2024 Hardik Saxena (Think Pixel)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Acknowledgments

- TMDB for providing the movie database API
- Appwrite for the backend-as-a-service platform
- The open-source community for the amazing tools and libraries
- All contributors who have helped improve this project

---

# Contact

## Support

For support, questions, or feedback:

- **Email**: [Contact Form](https://hardik.thinkpixel.org/contact)
- **Discord**: [Join our Discord](https://discord.gg/NKj5jRrTjP)
- **GitHub Issues**: [Open an issue](https://github.com/Vamp415/flixora-movie-site/issues)

## Social Media

Follow us for updates:

- **Twitter/X**: [@hardiks57184721](https://x.com/hardiks57184721)
- **Instagram**: [@_og.vamp_](https://www.instagram.com/_og.vamp_/)
- **LinkedIn**: [Hardik Saxena](https://www.linkedin.com/in/hardik-saxena-77b354271)

---

<p align="center">
  <strong>Made with ❤️ by <a href="https://hardik.thinkpixel.org/">Hardik Saxena</a></strong>
</p>

<p align="center">
  <strong>Powered by <a href="https://www.thinkpixel.org/">Think Pixel</a></strong>
</p>

<p align="center">
  <strong>⭐ Star this repository if you found it helpful!</strong>
</p>

---

# Screenshots

<p align="center">
  <img src="public/readme/hero.png" alt="Flixora Hero Section" width="100%" />
</p>

---

# FAQ

## Common Questions

### Q: Is this project free to use?

A: Yes, Flixora is open-source and free to use under the MIT License.

### Q: Do I need an API key to run this locally?

A: Yes, you need a TMDB API key and Appwrite credentials. See the [Local Setup](#local-setup) section for details.

### Q: Can I use this for commercial purposes?

A: Yes, the MIT License allows commercial use. However, ensure you comply with TMDB's API terms of service.

### Q: How do I contribute to this project?

A: See the [Contribution Guidelines](#contribution-guidelines) section for detailed instructions.

### Q: Is user data collected?

A: No, Flixora does not collect personal data. Favorites are stored locally in your browser.

### Q: Can I deploy this to my own server?

A: Yes, see the [Deployment Guide](#deployment-guide) section for instructions on Docker and manual deployment.

---

# Changelog

## Version 1.0.0 (Current)

### Released: January 2024

**Features**:
- Initial release
- Movie search with TMDB API integration
- Trending movies with Appwrite backend
- LocalStorage favorites system
- Responsive design with TailwindCSS
- SEO optimization with dynamic metadata
- Docker deployment support
- nginx configuration for production

**Tech Stack**:
- React 18.3.1
- Vite 6.0.5
- TailwindCSS 4.0.0
- Framer Motion 11.0.0
- Appwrite 18.1.1
- React Router DOM 7.18.2

---

# Future Documentation Improvements

## Recommended Additions

1. **API Rate Limiting Strategy**: Document strategies for handling TMDB and Appwrite rate limits
2. **Testing Guide**: Add comprehensive testing documentation (unit, integration, E2E)
3. **Performance Tuning**: Detailed guide on optimizing bundle size and runtime performance
4. **Accessibility Audit**: WCAG 2.1 compliance checklist and audit results
5. **Internationalization (i18n)**: Guide for adding multi-language support
6. **Progressive Web App (PWA)**: Documentation for converting to PWA
7. **Analytics Integration**: Privacy-friendly analytics implementation guide
8. **Backup Strategy**: Appwrite database backup and restore procedures
9. **Disaster Recovery**: Incident response and recovery procedures
10. **Cost Analysis**: Detailed breakdown of hosting and API costs

## Missing Information

- **Performance Benchmarks**: Actual measured performance metrics from production
- **User Analytics**: Real user behavior data (when analytics are implemented)
- **Error Rates**: Production error rates and common issues
- **API Usage Statistics**: TMDB and Appwrite API usage patterns
- **Server Specifications**: Recommended server specifications for deployment
- **Scaling Strategy**: Horizontal and vertical scaling guidelines
- **Security Audit Results**: Third-party security audit findings
- **Compliance Certifications**: SOC2, HIPAA, or other compliance certifications (if applicable)

---

**End of Documentation**
