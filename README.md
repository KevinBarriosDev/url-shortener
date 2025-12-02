# URL Shortener

A professional, full-stack URL shortener built with modern web technologies. This project demonstrates a robust and scalable solution for creating short, memorable links with analytics tracking and custom slugs.

**Developed as a technical challenge to showcase proficiency in full-stack development, architectural design, and modern web technologies.**

## 🎯 Project Overview

This URL shortener provides a complete solution for creating and managing short URLs with the following key features:

### Core Functionality

- ✅ **URL Shortening** - Convert long URLs into compact, shareable links
- ✅ **Custom Slugs** - Create branded, memorable short links
- ✅ **Smart Redirects** - Fast, reliable redirection with performance optimization
- ✅ **Click Analytics** - Track and monitor link performance in real-time

### Technical Highlights

- ✅ **Type-Safe Development** - Full TypeScript implementation
- ✅ **Modern Architecture** - Next.js 16 App Router with React Server Components
- ✅ **Database Security** - Row Level Security (RLS) with PostgreSQL
- ✅ **Input Validation** - Comprehensive validation on both client and server
- ✅ **Professional UI/UX** - Responsive design with visual feedback and animations
- ✅ **Error Handling** - Robust error management with user-friendly messages

## 🛠️ Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety and enhanced developer experience
- **TailwindCSS 4** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible component library
- **Lucide React** - Icon library

### Backend & Database

- **Next.js API Routes** - RESTful API endpoints
- **Supabase** - PostgreSQL database with built-in authentication
- **Row Level Security** - Database-level security policies

### Development Tools

- **ESLint** - Code linting and quality
- **PostCSS** - CSS processing
- **Git** - Version control

## 📋 Prerequisites

- Node.js 20+
- npm or yarn
- Supabase account (free tier available)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd url-shortener
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Configure your environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**To get these values:**

1. Create a free account at [Supabase](https://supabase.com)
2. Create a new project
3. Navigate to Settings → API
4. Copy the Project URL and API Keys

### 4. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Create a new query
4. Copy and execute the SQL migration from `supabase/migrations/001_create_urls_table.sql`

This will create:

- The `urls` table with proper schema
- Indexes for optimal query performance
- Row Level Security policies
- A function for tracking clicks

### 5. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
url-shortener/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── urls/          # URL CRUD operations
│   │   ├── [shortCode]/       # Dynamic redirect routes
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   ├── ui/                # Base UI components (shadcn)
│   │   ├── url-form.tsx       # URL creation form
│   │   └── url-list.tsx       # URL list with stats
│   ├── lib/
│   │   ├── supabase.ts        # Database client
│   │   ├── utils.ts           # Utility functions
│   │   └── url-generator.ts   # Short code generation logic
│   └── types/
│       └── index.ts           # TypeScript type definitions
├── supabase/
│   └── migrations/            # Database schema migrations
└── public/                    # Static assets
```

## 🗄️ Database Schema

### URLs Table

| Column        | Type      | Description                              |
| ------------- | --------- | ---------------------------------------- |
| id            | UUID      | Primary key                              |
| short_code    | TEXT      | Unique short identifier (indexed)        |
| original_url  | TEXT      | Original long URL                        |
| user_id       | UUID      | Foreign key to auth.users (nullable)     |
| clicks        | INTEGER   | Number of times the link was accessed    |
| created_at    | TIMESTAMP | Creation timestamp                       |
| last_accessed | TIMESTAMP | Last access timestamp                    |
| expires_at    | TIMESTAMP | Optional expiration date                 |
| custom_slug   | BOOLEAN   | Whether the slug was custom or generated |

## 🎨 Features & Functionality

### URL Shortening

- Automatic generation of unique 6-character alphanumeric codes
- Custom slug support with validation (3-20 characters)
- Duplicate slug detection with user-friendly error messages
- URL validation ensuring proper format

### Analytics & Tracking

- Real-time click tracking
- View recent URLs with statistics
- Last accessed timestamp
- Automatic list updates after URL creation

### User Experience

- Responsive design for all device sizes
- Visual feedback on all interactions
- Copy-to-clipboard functionality with confirmation
- Loading states with animated indicators
- Comprehensive error handling
- 404 page for non-existent URLs

## 🔐 Security Considerations

### Database Security

- **Row Level Security (RLS)** policies ensure data isolation
- Public read access for URL redirection
- Authenticated write access for URL creation

### Input Validation

- **Client-side validation** for immediate user feedback
- **Server-side validation** to prevent malicious inputs
- **URL sanitization** to prevent XSS attacks
- **Slug format validation** using regex patterns

### Error Handling

- Graceful handling of database errors
- User-friendly error messages
- No sensitive information exposed in error responses

## 📊 Technical Decisions

### Why Next.js 16?

- Server-side rendering for optimal SEO and performance
- Built-in API routes eliminate need for separate backend
- App Router provides better code organization
- Excellent TypeScript support

### Why Supabase?

- PostgreSQL provides robust, scalable data storage
- Built-in Row Level Security
- Real-time capabilities (for future features)
- Free tier suitable for development and small-scale production

### Why TypeScript?

- Type safety reduces runtime errors
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring and maintenance

## 🚀 Production Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in project settings
4. Deploy

**Note:** Ensure your Supabase project is configured to accept connections from your production domain.

## 🧪 Testing the Application

### Basic Flow Test

1. Enter a long URL (e.g., `https://www.example.com/very/long/path`)
2. Click "Shorten URL"
3. Copy the generated short URL
4. Open in a new tab - should redirect to original URL
5. Return to home page - click counter should increment

### Custom Slug Test

1. Enter a URL
2. Provide a custom slug (e.g., "my-link")
3. Short URL will use your custom slug
4. Try creating another URL with the same slug - should show error

## 📝 API Documentation

### POST /api/urls

Creates a new shortened URL.

**Request Body:**

```json
{
  "original_url": "https://example.com",
  "custom_slug": "optional-slug"
}
```

**Response:**

```json
{
  "id": "uuid",
  "short_code": "abc123",
  "original_url": "https://example.com",
  "clicks": 0,
  "created_at": "2024-01-01T00:00:00Z"
}
```

### GET /api/urls

Retrieves recent URLs (limit: 10).

**Response:**

```json
[
  {
    "id": "uuid",
    "short_code": "abc123",
    "original_url": "https://example.com",
    "clicks": 5,
    "created_at": "2024-01-01T00:00:00Z"
  }
]
```

## 📄 License

MIT License - Feel free to use this project for learning or as a base for your own implementations.

## 👨‍💻 About This Project

This project was developed as a technical challenge to demonstrate:

- Full-stack development capabilities
- Modern web architecture and best practices
- Clean code organization and documentation
- Problem-solving and technical decision-making
- Attention to detail in both functionality and user experience

The solution goes beyond basic requirements by implementing:

- Custom slug functionality
- Real-time analytics
- Comprehensive validation
- Professional UI/UX
- Security best practices
- Detailed documentation
