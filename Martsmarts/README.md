# MartSmarts - Business Portfolio Website

A modern, professional business portfolio website built with React.js, Tailwind CSS, and Framer Motion. Features light/dark mode, smooth animations, and a fully responsive design.

## Features

- ✨ **Modern UI/UX** - Beautiful, professional design with smooth animations
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🎨 **Highly Animated** - Smooth transitions and animations using Framer Motion
- 🚀 **Performance Optimized** - Fast loading times and optimized assets
- 🔍 **SEO Friendly** - Meta tags, structured data, and semantic HTML
- 📧 **Contact Form** - Functional contact form with validation
- 🎯 **Accessible** - WCAG compliant and keyboard navigation support

## Pages

- **Home** - Hero section, features, stats, and call-to-action
- **About** - Company story, values, team, and achievements
- **Services** - Service offerings with detailed descriptions
- **Portfolio** - Project showcase with filtering capabilities
- **Contact** - Contact form and business information

## Tech Stack

- **React 19** - Latest React with modern hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Router** - Client-side routing
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components (Header, Footer)
├── contexts/         # React contexts (ThemeContext)
├── pages/           # Page components (Home, About, Services, etc.)
├── App.jsx          # Main app component with routing
├── main.jsx         # Entry point
└── index.css        # Global styles and Tailwind imports
```

## Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom primary colors
  }
}
```

### Content

Update content in the respective page components:
- `src/pages/Home.jsx`
- `src/pages/About.jsx`
- `src/pages/Services.jsx`
- `src/pages/Portfolio.jsx`
- `src/pages/Contact.jsx`

### SEO

Update SEO meta tags in `index.html`:
- Title
- Description
- Open Graph tags
- Structured data (JSON-LD)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images and assets
- Code splitting
- Lazy loading
- Minimal bundle size

## License

This project is private and proprietary.

## Contact

For questions or support, please contact info@martsmarts.com
