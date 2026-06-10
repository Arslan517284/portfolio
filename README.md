# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Perfect for showcasing your projects and services to potential clients.

## 🚀 Features

- **Fully Responsive** – Mobile-first design that looks great on all devices
- **Modern UI** – Clean, professional design with smooth animations
- **SEO Optimized** – Meta tags and structured data for better search visibility
- **Fast Performance** – Optimized with Vite for lightning-fast loading
- **Easy Customization** – Simple component structure for easy modifications
- **Contact Form** – Integrated contact form (ready for Formspree, EmailJS, or your backend)
- **Social Integration** – Links to social media profiles
- **Smooth Scrolling** – Seamless navigation between sections

## 📋 Sections Included

1. **Header/Navigation** – Sticky header with mobile menu
2. **Hero** – Eye-catching banner with CTA buttons
3. **About** – Professional bio with skills and stats
4. **Services** – Your services/expertise areas
5. **Portfolio** – Showcase your best projects
6. **Contact** – Contact form and contact information
7. **Footer** – Links, social media, copyright

## 🛠️ Tech Stack

- **React 18** – UI library
- **Vite** – Fast build tool and dev server
- **Tailwind CSS** – Utility-first CSS framework
- **React Icons** – Icon library
- **React Scroll** – Smooth scrolling
- **Framer Motion** – Animation library (optional)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone or navigate to the project directory**
   ```bash
   cd website2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The site will open at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── styles/
│   └── index.css        # Global styles with Tailwind
├── App.jsx              # Main component
└── main.jsx             # Entry point
```

## ⚙️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if configured)
npm run lint

# Format code (if configured)
npm run format
```

## 🎨 Customization

### Colors & Branding
Edit the color scheme in `tailwind.config.js`:

```js
colors: {
  primary: "#3B82F6",      // Change to your brand color
  secondary: "#1F2937",    // Change secondary color
  accent: "#F59E0B",       // Change accent color
}
```

### Typography
Modify fonts in `tailwind.config.js`:

```js
fontFamily: {
  sans: ["Inter", "sans-serif"],
  heading: ["Poppins", "sans-serif"],
}
```

### Content
- Update text in each component file
- Replace placeholder images with your own
- Modify projects in `Portfolio.jsx`
- Update skills in `About.jsx`
- Edit services in `Services.jsx`

## 📝 Content Checklist

Before launching, update:

- [ ] Your name and headline in Hero section
- [ ] Professional photo in About section
- [ ] Bio and experience summary
- [ ] Skills list
- [ ] Projects (images, descriptions, links)
- [ ] Services you offer
- [ ] Contact email and phone
- [ ] Social media links
- [ ] Company/brand colors
- [ ] Logo/branding

## 📧 Contact Form Setup

The contact form is ready to be connected to a backend service. Choose one:

### Option 1: Formspree (Recommended for beginners)
1. Go to [Formspree.io](https://formspree.io)
2. Create an account and form
3. Update the form action in `Contact.jsx`

### Option 2: EmailJS
1. Sign up at [EmailJS.com](https://www.emailjs.com)
2. Get your API keys
3. Add EmailJS to the form

### Option 3: Your Own Backend
Update the `handleSubmit` function in `Contact.jsx` to call your API endpoint.

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Go to [Vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Click Deploy
5. Your site is live!

### Netlify
1. Push code to GitHub
2. Go to [Netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Deploy!

### GitHub Pages
```bash
npm run build
# Follow GitHub Pages deployment guide for your build output
```

## ⚡ Performance Tips

- Optimize images before uploading (use TinyPNG, ImageOptim)
- Use modern image formats (WebP)
- Lazy load images with `loading="lazy"`
- Keep bundle size small by removing unused dependencies
- Use production builds for deployment

## ♿ Accessibility

- Semantic HTML structure
- Alt text on all images
- Keyboard navigation support
- Color contrast compliance
- ARIA labels where needed

## 🔒 Security & SEO

- No sensitive data in code
- Environment variables in `.env.local`
- Meta tags for SEO
- Open Graph tags for social sharing
- Structured data (JSON-LD)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🐛 Troubleshooting

### Port already in use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Dependencies issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear cache and rebuild
npm run build
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Web Accessibility](https://www.w3.org/WAI/WCAG21/quickref/)

## 📄 License

This project is free to use and modify for personal and commercial purposes.

## 🤝 Support

For issues, questions, or improvements, feel free to reach out!

---

**Ready to launch?** Follow the deployment guide above and get your portfolio online! 🎉
