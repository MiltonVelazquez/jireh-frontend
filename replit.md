# Jireh - Angular E-commerce Application

## Overview
Jireh is an Angular 20 e-commerce application imported from GitHub and successfully configured for the Replit environment. The application appears to be a shopping cart system with multiple pages including home, products, cart, profile, and various other e-commerce features.

## Project Architecture
- **Framework**: Angular 20 with standalone components
- **Language**: TypeScript
- **Build System**: Angular CLI with esbuild
- **Structure**: Modern Angular architecture with component-based design

## Key Features
- Home page with navigation
- Product catalog and individual product pages
- Shopping cart functionality
- User authentication (login, profile)
- Contact and about pages
- Favorites system
- Payment methods and receipt handling

## Development Setup
- **Port**: 5000 (configured for Replit environment)
- **Host**: 0.0.0.0 with allowedHosts: true for proxy compatibility
- **Analytics**: Disabled for non-interactive environment
- **Styles**: Global styles located in `src/global_styles.css`

## Deployment Configuration
- **Target**: Autoscale (stateless web application)
- **Build**: `npm run build`
- **Serve**: Static files served from `dist/jireh` using serve package

## Recent Changes (2025-09-29)
- Configured Angular dev server for Replit proxy compatibility
- Fixed styles path from `src/styles.css` to `src/global_styles.css`
- Disabled Angular CLI analytics for automated environment
- Set up deployment configuration for production builds
- Added serve package for static file serving in production

## User Preferences
- Project successfully imported and ready for development
- All core functionality verified and working

## Current State
✅ Development server running successfully on port 5000
✅ Application loads and displays correctly
✅ Angular 20 features working with standalone components
✅ Ready for deployment to production