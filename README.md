# Prime Ventures Real Estate

A modern, responsive web application for Prime Ventures Holding, Africa's premier real estate investment and development company. We specialize in property acquisition, development, investment advisory, and comprehensive real estate services across the continent.

## 🌟 Overview

Prime Ventures Real Estate is a comprehensive platform that showcases our property portfolio, career opportunities, team expertise, and services. The application provides both public-facing features for clients and an admin dashboard for property management.

## Features

### Public Features

- **Property Listings**: Browse and explore our extensive collection of properties for sale, rent, and investment
- **Property Details**: Detailed property pages with images, specifications, and contact information
- **Career Opportunities**: View current job openings and apply for positions
- **Team Showcase**: Meet our experienced professionals and leadership team
- **Services Overview**: Learn about our comprehensive real estate services
- **About Us**: Company history, mission, and achievements
- **Contact Information**: Multiple ways to get in touch with our team

### Admin Features

- **Dashboard**: Overview of properties, users, and system analytics
- **Property Management**: Add, edit, and manage property listings
- **User Management**: Administer user accounts and permissions
- **Content Management**: Update website content and settings

## Tech Stack

### Frontend

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **TanStack Query** - Powerful data synchronization for React

### Backend & Infrastructure

- **Supabase** - PostgreSQL database, authentication, and real-time subscriptions
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation

### Development Tools

- **ESLint** - Code linting and formatting
- **TypeScript** - Type checking
- **Vite** - Development server and build optimization

## Architecture

The application follows a modern React architecture with:

- Component-based structure with reusable UI elements
- Route-based navigation with protected admin routes
- API integration via Supabase for data persistence
- Responsive design optimized for all devices
- TypeScript for enhanced developer experience and reliability

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or bun package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <YOUR_GIT_URL>
   cd prime-ventures-real-estate
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory and add your Supabase credentials:

   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**

   ```bash
   npm run dev
   # or
   bun run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── properties/     # Property-related components
│   └── ...
├── pages/              # Route components
│   ├── admin/          # Admin dashboard pages
│   └── ...
├── hooks/              # Custom React hooks
├── data/               # Static data and constants
├── assets/             # Images and static assets
└── lib/                # Utility functions and configurations
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## Deployment

This project can be deployed to various platforms:

- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag-and-drop the `dist` folder or connect via Git
- **Railway**: Deploy with Docker or Node.js
- **AWS/GCP/Azure**: Use static hosting services

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary to Prime Ventures Holding.

## Contact

For questions or support, please contact our development team or visit our website.

---

**Prime Ventures Holding** - Building Africa's Real Estate Future
