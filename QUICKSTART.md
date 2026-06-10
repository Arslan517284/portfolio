# Quick Start Checklist

Get your portfolio website up and running in minutes!

## Step 1: Initial Setup (5 minutes)

- [ ] Open terminal and navigate to project folder
  ```bash
  cd website2
  ```

- [ ] Install dependencies
  ```bash
  npm install
  ```

- [ ] Start development server
  ```bash
  npm run dev
  ```

- [ ] Open browser to `http://localhost:5173`

## Step 2: Basic Customization (15 minutes)

### Update Your Info

**In `src/components/Hero.jsx`:**
- [ ] Change "Your Name" to your name
- [ ] Update headline (e.g., "Full-Stack Developer | Designer")
- [ ] Update tagline

**In `src/components/About.jsx`:**
- [ ] Replace placeholder image URL with your photo
- [ ] Update bio text (2-3 paragraphs)
- [ ] Update skills list
- [ ] Update stats (projects, clients, years)

**In `src/components/Contact.jsx`:**
- [ ] Update email address
- [ ] Update phone number
- [ ] Update location
- [ ] Add social media links (LinkedIn, GitHub, Twitter)

**In `src/components/Footer.jsx`:**
- [ ] Update copyright name
- [ ] Update social media links
- [ ] Add privacy/terms pages (optional)

## Step 3: Brand & Design (10 minutes)

**Update Colors in `tailwind.config.js`:**
```js
colors: {
  primary: "#3B82F6",      // Change to your brand color
  secondary: "#1F2937",    // Change secondary color
  accent: "#F59E0B",       // Change accent color
}
```

**Update Logo/Brand in `Header.jsx` and `Footer.jsx`:**
- [ ] Replace "Your." with your brand name

## Step 4: Portfolio Projects (20 minutes)

**In `src/components/Portfolio.jsx`:**
- [ ] Add your project images (update image URLs)
- [ ] Update project titles
- [ ] Update project descriptions
- [ ] Update technologies used
- [ ] Add links to live projects
- [ ] Add GitHub links

**Recommended: 3-6 projects minimum**

Each project should have:
- Professional screenshot/image
- Clear title
- 1-2 sentence description
- 3-5 key technologies
- Live link and/or GitHub link

## Step 5: Services (5 minutes)

**In `src/components/Services.jsx`:**
- [ ] Update service titles
- [ ] Update service descriptions
- [ ] Adjust icons (from react-icons library)

**Typical services:**
- Web Development
- UI/UX Design
- Performance Optimization
- Responsive Design
- Maintenance & Support
- Consulting

## Step 6: Content Assets (Ongoing)

Gather and optimize:

- [ ] **Professional headshot** (300x300px, JPG/PNG)
- [ ] **Project screenshots** (1200x900px, compressed)
- [ ] **Hero background** (1920x1080px, optional)
- [ ] **Brand logo** (SVG preferred, PNG backup)
- [ ] **Favicon** (save as `public/favicon.ico`)

**Image Optimization:**
- Use TinyPNG or ImageOptim
- Aim for < 100KB per image
- Use modern formats (WebP with PNG fallback)

## Step 7: Connect Contact Form (10 minutes)

Choose one service:

### Option A: Formspree (Easiest)
1. Go to [formspree.io](https://formspree.io)
2. Sign up with email
3. Create new form for your domain
4. Copy form ID
5. Update `Contact.jsx` handleSubmit function

### Option B: EmailJS
1. Go to [emailjs.com](https://www.emailjs.com)
2. Sign up and create template
3. Get Service ID, Template ID, Public Key
4. Add to `.env.local`:
   ```
   VITE_EMAILJS_SERVICE_ID=your_id
   VITE_EMAILJS_TEMPLATE_ID=your_id
   VITE_EMAILJS_PUBLIC_KEY=your_key
   ```
5. Update Contact.jsx to use EmailJS

### Option C: Your Backend
- Update the form submission endpoint in `Contact.jsx`
- Point to your API

## Step 8: SEO Setup (10 minutes)

**In `index.html`:**
- [ ] Update meta description
- [ ] Update meta keywords
- [ ] Update Open Graph tags (for social sharing)
- [ ] Update title tag

**In CLAUDE.md:**
- [ ] Note this is already configured

**Additional:**
- [ ] Create `public/sitemap.xml`
- [ ] Create `public/robots.txt`

## Step 9: Testing (10 minutes)

**Desktop:**
- [ ] All pages load correctly
- [ ] All links work
- [ ] Contact form works
- [ ] No console errors
- [ ] Smooth scrolling works

**Mobile:**
- [ ] Responsive layout looks good
- [ ] Menu works on mobile
- [ ] Images display properly
- [ ] Touch interactions work
- [ ] Text is readable

**Performance:**
- [ ] Page loads in under 3 seconds
- [ ] No broken images
- [ ] Smooth animations

## Step 10: Build & Deploy (15 minutes)

### Local Build Test
```bash
npm run build
npm run preview
```

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import GitHub repo
4. Click Deploy
5. Your site is live!

### Deploy to Netlify
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select repo and deploy
5. Your site is live!

## Step 11: Post-Launch (Ongoing)

- [ ] Share on LinkedIn with link
- [ ] Share on Twitter/social media
- [ ] Update email signature
- [ ] Add to resume
- [ ] Monitor analytics
- [ ] Respond to inquiries
- [ ] Update portfolio regularly

---

## Estimated Timeline

| Step | Time | Notes |
|------|------|-------|
| Setup | 5m | Install dependencies, run dev server |
| Customization | 15m | Update personal info |
| Branding | 10m | Colors, logo |
| Projects | 20m | Add 3-6 portfolio items |
| Services | 5m | Define what you offer |
| Contact Form | 10m | Choose service, connect |
| SEO | 10m | Meta tags, structured data |
| Testing | 10m | Desktop, mobile, performance |
| Deploy | 15m | Build, push to GitHub, deploy |
| **Total** | **~90 minutes** | **Full launch** |

---

## Common Customizations

### Change font sizes
Edit `src/styles/index.css` and Tailwind classes in components

### Add more sections
Copy existing section component, modify, add to `App.jsx`

### Dark mode
Install `next-themes` or use Tailwind dark mode with CSS

### Blog section
Create `Blog.jsx` component with blog post list and detail pages

### Testimonials
Create `Testimonials.jsx` with client quotes and ratings

### Newsletter
Add email signup using MailerLite, ConvertKit, or similar

---

## Troubleshooting

**Dev server won't start:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Images not showing:**
- Ensure URLs are correct
- Use absolute URLs or place in `public/` folder
- Check browser console for errors

**Styling issues:**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check Tailwind config

**Build fails:**
```bash
npm run build
# Check error messages, fix issues, rebuild
```

---

## Next: Advanced Features

After launch, consider adding:

- [ ] Blog section with MDX
- [ ] Testimonials carousel
- [ ] Dark mode toggle
- [ ] Newsletter signup
- [ ] Case studies
- [ ] Video portfolio
- [ ] Live chat support
- [ ] Analytics dashboard
- [ ] CMS integration

---

## Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Portfolio Tips](https://www.smashingmagazine.com/2021/01/portfolio-websites/)

---

**You're all set! Start customizing and launch your portfolio today! 🚀**
