# MovieZap - Movie Website Specification

## Project Overview
- **Project Name**: MovieZap
- **Type**: Full-stack Next.js 14+ Web Application
- **Core Functionality**: Movie information portal with download links, category filtering, and admin management panel
- **Target Users**: Movie enthusiasts looking for download links

## Tech Stack
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- MongoDB + Mongoose
- Node.js runtime

## Design Style
- Classic flat design (no rounded corners, no heavy shadows)
- Header background: #f1f1f1
- Section blue bars: #0ea5c6
- Red download buttons: #d32f2f
- Secondary blue buttons: #1976d2
- White content background
- Thin gray separators (#e5e5e5)
- Simple traditional fonts

## Database Schema (MongoDB + Mongoose)

### Movie Model
```typescript
{
  title: string
  slug: string (unique, auto-generated)
  category: string
  poster: string
  screenshots: string[]
  description: string
  releaseDate: string
  genre: string
  quality: string
  runtime: string
  fileSize: string
  videoUrl: string
  createdAt: Date
}
```

## Page Structure

### 1. Home Page (/)
- Header with logo and notice text
- Telegram banner section
- Top category menu (blue links)
- Search bar
- Latest Updates section
- Movie list in simple list rows (not cards)
- Clicking movie → /movie/[slug]

### 2. Movie Details Page (/movie/[slug])
- Blue title bar with movie name
- Poster centered
- Movie info rows with thin gray separators
- Screenshots grid
- Big red DOWNLOAD NOW button → /download/[slug]

### 3. Download Page (/download/[slug])
- File name display
- File size (green text)
- Large red DOWNLOAD NOW button
- Secondary blue server button
- Redirect → /file/[slug]

### 4. File Page (/file/[slug])
- HTML5 video player
- Direct download button
- Back to home link

### 5. Category Page (/category/[category])
- Filter movies by category
- Same classic list layout

### 6. Admin Panel (/admin)
- Login with secret key from .env
- Add/Edit/Delete movies
- Table layout for movie list

## API Routes

### Movies API
- GET /api/movies - Get all movies
- GET /api/movies/[slug] - Get single movie
- POST /api/movies - Create movie
- PUT /api/movies/[slug] - Update movie
- DELETE /api/movies/[slug] - Delete movie
- GET /api/movies/category/[category] - Get by category

## Categories
- Telugu (2026) Movies
- Tamil New Movies
- Hollywood Telugu Dubbed
- Telugu WEB Series

## Acceptance Criteria
1. All pages render without errors
2. MongoDB connection works
3. CRUD operations functional
4. Slug auto-generation works
5. Category filtering works
6. Admin authentication works
7. Responsive on mobile
8. Matches classic flat design exactly
