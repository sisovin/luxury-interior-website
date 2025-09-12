# 🏡 LUXE INTERIORS WEBSITE

A modern, luxury interior design website built with Next.js, featuring a comprehensive admin dashboard and user management system.

## ✨ Features

### 🎨 **Frontend Features**

- **Modern Landing Page** with hero section, services showcase, and project gallery
- **Responsive Design** optimized for desktop, tablet, and mobile devices
- **Interactive Components** with smooth animations using Framer Motion
- **Professional UI** with Tailwind CSS and custom gold accent theme
- **Image Gallery** showcasing interior design projects
- **Contact Forms** for client inquiries and consultation booking

### 🔐 **Authentication System**

- **Role-Based Access Control** (Admin/User)
- **Session Management** with secure cookie-based authentication
- **Sign In/Sign Up** pages with form validation
- **Protected Routes** for dashboard and admin areas
- **User Avatar** with dropdown menu in header

### 📊 **Admin Dashboard**

- **Comprehensive Admin Panel** with collapsible sidebar navigation
- **Project Management** with progress tracking and status updates
- **Client Management** with contact information and project history
- **Analytics Overview** with revenue charts and statistics
- **User Management** capabilities
- **Real-time Notifications** system
- **Responsive Design** for all screen sizes

### 👤 **User Dashboard**

- **Personal Project Tracking** for client users
- **Consultation Scheduling** interface
- **Project Progress Monitoring**
- **Activity Feed** with recent updates
- **Profile Management**

### 🛠️ **Technical Features**

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Responsive Components** with shadcn/ui
- **Modern React Hooks** for state management
- **Mock Data System** for development and testing

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/sisovin/luxury-interior-website.git
   cd luxury-interior-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the website.

## 🔑 Demo Credentials

### Admin Access

- **Email:** `admin@example.com`
- **Password:** `admin$123`
- **Access:** Full admin dashboard with project and client management

### User Access

- **Email:** `user@example.com`
- **Password:** `password$123`
- **Access:** User dashboard with personal project tracking

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard
│   ├── dashboard/         # User dashboard
│   ├── signin/            # Authentication pages
│   ├── signup/
│   ├── api/               # API routes
│   │   └── auth/          # Authentication endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/                # shadcn/ui components
│   ├── About.tsx          # About section
│   ├── Contact.tsx        # Contact section
│   ├── Footer.tsx         # Footer component
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── Projects.tsx       # Projects showcase
│   └── Services.tsx       # Services section
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
└── public/                # Static assets
    ├── images/            # Image assets
    └── media/             # Video assets
```

## 🎯 Key Pages & Features

### 🏠 **Home Page** (`/`)

- Hero section with call-to-action
- Services overview
- Featured projects gallery
- About section
- Contact information

### 🔐 **Authentication**

- **Sign In** (`/signin`) - User and admin login
- **Sign Up** (`/signup`) - New user registration

### 👤 **User Dashboard** (`/dashboard`)

- Personal project overview
- Consultation scheduling
- Progress tracking
- Activity history

### 🛡️ **Admin Dashboard** (`/admin`)

- **Dashboard Overview** - Statistics and charts
- **Projects Management** - Full project lifecycle
- **Client Management** - Contact and project history
- **Messages** - Communication system (placeholder)
- **Analytics** - Performance metrics (placeholder)
- **Settings** - System configuration (placeholder)

## 🎨 Design System

### Color Palette

- **Primary Gold:** `#D4AF37` (luxury accent)
- **Background:** `#F9FAFB` (light gray)
- **Text:** `#111827` (dark gray)
- **Borders:** `#E5E7EB` (medium gray)

### Typography

- **Headings:** Custom serif font for elegance
- **Body:** Sans-serif for readability
- **UI Elements:** Medium weight for clarity

### Components

- **Buttons:** Multiple variants (luxury, outline, ghost)
- **Cards:** Rounded corners with subtle shadows
- **Forms:** Clean inputs with focus states
- **Navigation:** Responsive with mobile menu

## 🛠️ Technology Stack

- **Framework:** Next.js 15 with TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui component library
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State Management:** React Hooks
- **Authentication:** Custom session-based system
- **Development:** ESLint, Prettier for code quality

## 📱 Responsive Design

The website is fully responsive and optimized for:

- **Desktop:** Full-featured experience with sidebar navigation
- **Tablet:** Adapted layouts with touch-friendly interfaces
- **Mobile:** Optimized mobile menu and compact layouts

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

### Environment Setup

The project uses environment variables for configuration. Create a `.env.local` file for local development:

```bash
# Add your environment variables here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy with automatic builds

### Other Platforms

The project can be deployed on any platform that supports Next.js:

- Netlify
- Railway
- Heroku
- Self-hosted

## 📈 Future Enhancements

- **Database Integration** - Replace mock data with real database
- **Email Notifications** - Automated client communications
- **File Upload** - Project image and document management
- **Payment Integration** - Invoice and payment processing
- **Advanced Analytics** - Detailed business metrics
- **Real-time Chat** - Client-admin communication
- **Multi-language Support** - Internationalization
- **Mobile App** - React Native companion app

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:

- **Website:** [Your Website URL]
- **Email:** info@luxeinteriors.com
- **Documentation:** [Project Wiki/Docs URL]

---

**Built with ❤️ for luxury interior design professionals**
