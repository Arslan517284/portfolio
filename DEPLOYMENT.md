# Deployment Guide

This guide walks you through deploying your portfolio website to production.

## Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All content is updated (name, bio, projects, contact info)
- [ ] All images are optimized and in place
- [ ] No console errors in development
- [ ] Contact form is functional
- [ ] Mobile layout is tested and looks good
- [ ] All links work (internal and external)
- [ ] No broken images or 404 errors
- [ ] Page loads in under 3 seconds
- [ ] SEO meta tags are in place
- [ ] Social media links are correct
- [ ] No sensitive data in code or commits

## Option 1: Vercel (Recommended)

Vercel is the easiest and fastest way to deploy a Vite + React app.

### Steps:

1. **Create a Vercel account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or email

2. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/website2.git
   git push -u origin main
   ```

3. **Import project in Vercel**
   - Click "New Project" in Vercel dashboard
   - Select your GitHub repository
   - Accept default settings (Vite is auto-detected)
   - Click "Deploy"

4. **Your site is live!**
   - Vercel assigns a URL (e.g., website2.vercel.app)
   - Every push to main auto-deploys

### Custom Domain

1. Go to project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS setup instructions from your domain registrar

---

## Option 2: Netlify

Similar to Vercel with excellent performance and reliability.

### Steps:

1. **Create a Netlify account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub

2. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/website2.git
   git push -u origin main
   ```

3. **Deploy from Git**
   - Click "New site from Git" in Netlify
   - Connect GitHub and select repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy"

4. **Your site is live!**
   - Netlify assigns a URL
   - Every push auto-deploys

### Custom Domain

1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records at your registrar

---

## Option 3: GitHub Pages

Free hosting directly from GitHub (static sites only).

### Steps:

1. **Create GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/website2.git
   git push -u origin main
   ```

2. **Update vite.config.js**
   ```js
   export default {
     base: '/website2/',  // if deploying to subdirectory
     // ... rest of config
   }
   ```

3. **Build and deploy**
   ```bash
   npm run build
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "GitHub Pages"
   - Source: Select `gh-pages` branch
   - Your site is at `yourusername.github.io/website2`

---

## Performance Optimization

### Before Deployment:

1. **Optimize Images**
   - Use tools like TinyPNG, ImageOptim
   - Convert to WebP format
   - Resize to appropriate dimensions

2. **Build Analysis**
   ```bash
   npm run build
   ```
   Check the output size and warnings

3. **Test Performance**
   - Use Lighthouse in Chrome DevTools
   - Aim for 90+ scores
   - Test on mobile and desktop

### After Deployment:

1. **Set up Analytics**
   - Add Google Analytics ID to `.env`
   - Track page views and user behavior

2. **Monitor Performance**
   - Use Vercel Analytics or Netlify Analytics
   - Monitor Core Web Vitals
   - Track user engagement

3. **Set up Monitoring**
   - Use UptimeRobot for uptime monitoring
   - Get alerts if site goes down

---

## SSL Certificate

Both Vercel and Netlify automatically provide free SSL certificates (HTTPS). No additional setup needed.

---

## Environment Variables in Production

1. Create `.env.local` locally (never commit)
2. In Vercel/Netlify dashboard:
   - Go to Settings → Environment Variables
   - Add your variables
   - Deploy will use these values

Example:
```
VITE_API_URL=https://api.example.com
VITE_EMAILJS_SERVICE_ID=abc123
```

---

## Troubleshooting

### Build fails on deployment

**Error:** `Command failed: npm run build`

**Solutions:**
- Check for console errors locally
- Ensure all dependencies are in `package.json`
- Verify Node.js version matches (check `.nvmrc`)

### Site shows blank page

**Solutions:**
- Check browser console for errors
- Verify build output in `dist/` folder
- Check that `index.html` exists in dist

### Images not loading

**Solutions:**
- Use absolute paths or proper relative paths
- Ensure images are in `public/` folder
- Check file names for case sensitivity

### Performance issues

**Solutions:**
- Optimize images
- Use lazy loading
- Remove unused dependencies
- Check bundle size: `npm run build -- --analyze`

---

## Rollback

If something goes wrong after deployment:

**Vercel:**
- Go to Deployments tab
- Click the previous successful deployment
- Click "Redeploy"

**Netlify:**
- Go to Deploys tab
- Click on a previous successful deploy
- Click "Publish deploy"

---

## Next Steps After Launch

1. **Share your portfolio**
   - Add link to LinkedIn profile
   - Share on social media
   - Update email signature

2. **Monitor and maintain**
   - Keep dependencies updated
   - Monitor analytics
   - Respond to contact form submissions

3. **Iterate and improve**
   - Add new projects regularly
   - Update skills and experience
   - Gather user feedback
   - A/B test CTAs

4. **SEO improvements**
   - Submit sitemap to Google Search Console
   - Monitor search rankings
   - Update content for keywords

---

## Useful Resources

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Pages Guide](https://pages.github.com)
- [Web Vitals](https://web.dev/vitals/)
- [SEO Best Practices](https://developers.google.com/search)

---

**Congratulations on launching your portfolio! 🎉**
