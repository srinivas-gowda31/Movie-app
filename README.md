# Netflix-Style Movie Streaming Web Application

A fully responsive Netflix-style movie streaming frontend built with React, Vite, and Tailwind CSS. The application fetches real movie data from The Movie Database (TMDB) API and displays it in an elegant, modern interface inspired by Netflix's design language.

## 🎬 Features

### UI/UX Design
- **Dark Theme** - Netflix-inspired dark color scheme
- **Hero Banner** - Large featured movie with backdrop, title, and action buttons
- **Responsive Layout** - Fully responsive for mobile, tablet, and desktop
- **Horizontal Scrolling** - Smooth scrolling movie carousels with navigation arrows
- **Netflix-Style Cards** - Beautiful movie cards with hover animations and overlay effects
- **Glassmorphism Effects** - Modern glass effect modals and UI elements
- **Smooth Animations** - Framer Motion animations for transitions and interactions

### Functional Features
- **Real-time API Integration** - Fetches movies from TMDB API using Axios
- **Multiple Categories** - Trending, Top Rated, Action, Comedy, Horror, Romance, Documentaries
- **Search Functionality** - Real-time movie search with dynamic results
- **Movie Modal** - Detailed movie information with:
  - YouTube trailer player
  - Full synopsis
  - Release date and runtime
  - Rating and genres
  - Cast information
- **Skeleton Loaders** - Loading states while fetching data
- **Error Handling** - Graceful error messages for API failures
- **Navigation Bar** - Netflix-style header with search bar and user avatar
- **Mobile-Friendly** - Optimized navigation and touch interactions

## 🛠 Tech Stack

- **React 18** - UI library with hooks
- **Vite** - Ultra-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **React Modal** - Modal dialog component

## 📂 Folder Structure

```
movies/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar with search
│   │   ├── HeroBanner.jsx        # Featured movie banner
│   │   ├── MovieCard.jsx         # Individual movie card
│   │   ├── MovieRow.jsx          # Horizontal scrolling row
│   │   ├── MovieModal.jsx        # Movie details modal
│   │   └── SkeletonLoader.jsx    # Loading skeleton
│   ├── pages/                    # Page components (for future routing)
│   ├── services/
│   │   └── movieService.js       # TMDB API service
│   ├── hooks/
│   │   └── useMovies.js          # Custom hooks for fetching data
│   ├── utils/
│   │   └── constants.js          # Utility functions and constants
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles
├── .env                          # Environment variables (API key)
├── .env.example                  # Example env file
├── index.html                    # HTML entry point
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Project dependencies
└── .gitignore                   # Git ignore rules
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory:**
   ```bash
   cd movies
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   - Copy `.env.example` to `.env`
   - Add your TMDB API key (already provided in `.env`)
   ```bash
   VITE_TMDB_API_KEY=your_api_key_here
   VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
   ```

### Development

**Start the development server:**
```bash
npm run dev
```

The application will open at `http://localhost:3000` with hot module replacement (HMR) enabled.

### Production Build

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

The optimized build will be in the `dist/` folder, ready for deployment.

## 📡 API Integration

### TMDB API Service
The application uses The Movie Database (TMDB) API v3 to fetch movie data. The API integration is handled through `movieService.js` with the following endpoints:

- **Trending Movies** - `/trending/movie/week`
- **Top Rated** - `/movie/top_rated`
- **Movies by Genre** - `/discover/movie` (with genre filter)
- **Movie Details** - `/movie/{id}` (with videos and credits)
- **Search** - `/search/movie`

### How API Integration Works

1. **Environment Variables** - API key is stored securely in `.env` file
2. **Axios Instance** - Centralized API client in `movieService.js`
3. **Custom Hooks** - `useMovies()` and `useMovieDetails()` handle data fetching with loading and error states
4. **Error Handling** - Try-catch blocks and error state management
5. **Caching** - React's built-in caching through component state

```javascript
// Example API call
const movies = await movieService.getTrending();
// Returns array of movie objects with: id, title, poster_path, overview, vote_average, etc.
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change Netflix colors:
```javascript
colors: {
  netflix: {
    black: '#141414',
    gray: '#221f1f',
    dark: '#0f0f0f',
  }
}
```

### Icons
Replace icons from [React Icons](https://react-icons.github.io/react-icons/) in components.

### Animations
Adjust Framer Motion animations in component files. Learn more at [framer.com/motion](https://www.framer.com/motion/).

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile** - < 768px (md)
- **Tablet** - 768px - 1024px (lg)
- **Desktop** - > 1024px

All components use Tailwind's responsive utilities (`md:`, `lg:`, etc.) for adaptive layouts.

## 🌐 Deployment on Vercel (Free)

### Method 1: Using Git (Recommended)

1. **Initialize Git (if not already done):**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub:**
   - Create a new repository on [GitHub](https://github.com)
   - Add remote and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/netflix-movies.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variable: `VITE_TMDB_API_KEY=your_api_key`
   - Click "Deploy"

### Method 2: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Add environment variables** in Vercel dashboard under project settings.

### Method 3: Direct Upload

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Drag and drop `dist/` folder** to [vercel.com/import/static](https://vercel.com/import/static)

3. **Configure environment variables** after deployment.

## 🔐 Environment Variables

Keep your API key secure:
- **Never commit `.env` file** (already in `.gitignore`)
- **Use `.env.example`** as template for documentation
- **Add secrets in hosting platform's dashboard** (Vercel, Netlify, etc.)

## ⚡ Performance Optimizations

- **Code Splitting** - Vite automatically splits code by route boundaries
- **Image Optimization** - TMDB provides optimized image URLs
- **Lazy Loading** - Components load on scroll with `whileInView` from Framer Motion
- **Smooth Scrolling** - CSS `scroll-behavior: smooth` and smooth scroll containers
- **Skeleton Loaders** - Better perceived performance during loading

## 🐛 Troubleshooting

### API Key Not Working
- Verify API key in `.env` file
- Check that `VITE_TMDB_API_KEY` environment variable is set
- Test API key at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)

### Movies Not Loading
- Check browser console for API errors
- Verify internet connection
- Check TMDB API status
- Ensure API key has sufficient requests quota

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild Tailwind CSS: `npm run build`
- Check that `tailwind.config.js` includes correct content paths

### Port 3000 Already in Use
- Change port in `vite.config.js`:
```javascript
server: {
  port: 3001,
}
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [TMDB API Docs](https://developer.themoviedb.org/docs)
- [Axios Documentation](https://axios-http.com/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

**Built with ❤️ by a senior frontend engineer**

Happy streaming! 🎬
