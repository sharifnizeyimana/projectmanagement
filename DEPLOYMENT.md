# Deployment Guide

This guide covers different deployment options for Project Command Center.

## 📦 Build for Production

First, create a production build:

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel provides the easiest deployment with zero configuration.

#### Deploy with GitHub

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/your-repo
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel detects Vite automatically

3. **Configure Environment Variables**
   In Vercel dashboard, add:

   ```
   VITE_BACKEND=supabase
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Deploy**
   - Click "Deploy"
   - Your app will be live at `your-project.vercel.app`

#### Deploy with Vercel CLI

```bash
npm install -g vercel
vercel login
vercel

# Follow the prompts
# Add environment variables when prompted
```

### Option 2: Netlify

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**

   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod

   # Publish directory: dist
   ```

3. **Or use Netlify UI**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Configure environment variables in Settings

4. **Configure redirects**
   Create `public/_redirects`:
   ```
   /*  /index.html  200
   ```

### Option 3: GitHub Pages

1. **Update `vite.config.ts`**

   ```typescript
   export default defineConfig({
     base: "/your-repo-name/",
     // ... rest of config
   });
   ```

2. **Build**

   ```bash
   npm run build
   ```

3. **Deploy with gh-pages**

   ```bash
   npm install -g gh-pages
   gh-pages -d dist
   ```

4. **Or use GitHub Actions**
   Create `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy

   on:
     push:
       branches: [main]

   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: 18
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

### Option 4: Docker

1. **Create `Dockerfile`**

   ```dockerfile
   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=builder /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/conf.d/default.conf
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Create `nginx.conf`**

   ```nginx
   server {
     listen 80;
     server_name _;
     root /usr/share/nginx/html;
     index index.html;

     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```

3. **Build and run**
   ```bash
   docker build -t project-command-center .
   docker run -p 8080:80 project-command-center
   ```

### Option 5: Static Hosting (AWS S3, Google Cloud Storage)

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Upload `dist/` folder** to your hosting provider

3. **Configure routing**
   All routes should serve `index.html` for React Router to work

## 🗄️ Backend Deployment

### JSON Server (Development/Demo)

For quick demos, you can deploy JSON Server:

**Railway.app:**

```bash
# Create package.json with start script
{
  "scripts": {
    "start": "json-server --watch db.json --port $PORT"
  }
}

# Push to GitHub and connect to Railway
```

**Heroku:**

```bash
heroku create your-api-name
git push heroku main
```

### Supabase (Production)

1. **Create project** at [supabase.com](https://supabase.com)

2. **Run schema**
   - Go to SQL Editor
   - Paste contents of `supabase/schema.sql`
   - Execute

3. **Get credentials**
   - Go to Settings > API
   - Copy Project URL and anon key

4. **Update frontend environment**

   ```env
   VITE_BACKEND=supabase
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

5. **Seed data (optional)**
   - Update `supabase/seed.sql` with your user ID
   - Run in SQL Editor

## 🔧 Environment Configuration

### Development (.env.local)

```env
VITE_BACKEND=json
VITE_API_URL=http://localhost:3001
```

### Production (.env.production)

```env
VITE_BACKEND=supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## ✅ Pre-Deployment Checklist

- [ ] All tests pass (`npm test`)
- [ ] No linting errors (`npm run lint`)
- [ ] Code is formatted (`npm run format`)
- [ ] Environment variables configured
- [ ] Backend is set up (JSON Server or Supabase)
- [ ] Update repository URL in package.json
- [ ] Update README with your project details
- [ ] Test production build locally (`npm run build && npm run preview`)
- [ ] Configure custom domain (optional)

## 🔍 Troubleshooting

### Blank page after deployment

- Check browser console for errors
- Verify `base` path in `vite.config.ts`
- Ensure routing is configured (all routes → index.html)

### 404 errors on refresh

- Configure server to serve index.html for all routes
- Check `.htaccess`, `_redirects`, or server config

### API connection errors

- Verify CORS settings
- Check environment variables are set correctly
- Ensure API URL is accessible from frontend

### Build fails

- Check Node version (18+ required)
- Clear node_modules and reinstall
- Check for TypeScript errors

## 📊 Performance Optimization

### After deployment:

1. **Enable compression** (gzip/brotli)
2. **Configure caching headers**
3. **Use CDN** for static assets
4. **Monitor performance** with Lighthouse
5. **Set up analytics** (optional)

## 🔐 Security

- Never commit `.env` files
- Use environment variables for all secrets
- Enable HTTPS in production
- Configure CSP headers
- Keep dependencies updated

## 📈 Monitoring

Consider adding:

- Error tracking (Sentry)
- Analytics (Google Analytics, Plausible)
- Performance monitoring (Vercel Analytics)
- Uptime monitoring

## 🆘 Getting Help

- Check deployment platform documentation
- Review Vite deployment guide
- Open an issue on GitHub
- Check existing issues for solutions

---

Choose the deployment option that best fits your needs. Vercel is recommended for its simplicity and excellent Vite support.
