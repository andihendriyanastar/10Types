# 10Types Production Deployment Guide

## Overview
Complete guide for deploying 10Types to production with real Supabase backend integration.

## Prerequisites

### 1. Supabase Project Setup
1. Create a new project at [supabase.com](https://supabase.com)
2. Note your project URL and anon key
3. Run the database schema in the SQL editor:
   ```bash
   # Copy contents of supabase/database-schema.sql into Supabase SQL Editor
   ```

### 2. Development Environment
```bash
# Install Node.js (18+) and npm
npm install

# Install Supabase CLI (optional, for local development)
npm install -g @supabase/cli
```

## Deployment Options

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Fill in your Supabase credentials:
     ```env
     VITE_SUPABASE_URL=https://your-project.supabase.co
     VITE_SUPABASE_ANON_KEY=your-anon-key-here
     VITE_APP_URL=https://your-domain.vercel.app
     ```

3. **Deploy**
   ```bash
   # Build and deploy
   npm run build
   vercel --prod

   # Or use the deploy script
   npm run deploy
   ```

4. **Set Environment Variables in Vercel Dashboard**
   - Go to your project in Vercel dashboard
   - Navigate to Settings > Environment Variables
   - Add all variables from your `.env` file

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --dir=dist --prod
   ```

3. **Environment Variables**
   - Set environment variables in Netlify dashboard
   - Site Settings > Environment Variables

### Option 3: Custom Server

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Serve static files**
   ```bash
   # Using serve
   npm install -g serve
   serve -s dist -p 3000

   # Or using nginx, Apache, etc.
   # Point document root to ./dist folder
   ```

## Database Setup

### 1. Run Schema Migration
Execute the SQL in `supabase/database-schema.sql` in your Supabase project:

1. Go to Supabase Dashboard > SQL Editor
2. Copy and paste the entire schema
3. Click "Run" to execute

### 2. Enable Row Level Security
The schema automatically enables RLS policies. Verify in Authentication > Policies.

### 3. Configure Storage (Optional)
For profile photo uploads:
1. Go to Storage in Supabase dashboard
2. Create a bucket named `profile-photos`
3. Set appropriate policies for authenticated users

## Environment Variables Reference

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes | `https://abc123.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes | `eyJ0eXAiOiJKV1QiLCJ...` |
| `VITE_APP_URL` | Your app's URL | Yes | `https://10types.vercel.app` |
| `VITE_APP_NAME` | Application name | No | `10Types` |
| `VITE_ENABLE_MULTIPLAYER` | Enable multiplayer features | No | `true` |
| `VITE_ENABLE_CLASSROOM` | Enable classroom features | No | `true` |
| `VITE_ENABLE_PREMIUM` | Enable premium features | No | `false` |

## Testing Production Build

1. **Local production testing**
   ```bash
   npm run build
   npm run preview
   ```

2. **Test with real Supabase**
   - Set environment variables in `.env`
   - Run `npm run dev` with production Supabase

3. **Verify functionality**
   - User registration/login
   - Learning progress saving
   - Game statistics tracking
   - Profile management

## Post-Deployment Checklist

### ✅ Authentication
- [ ] User registration works
- [ ] Login/logout functions properly  
- [ ] Password reset emails are sent
- [ ] User profiles are created automatically

### ✅ Learning System
- [ ] Progress saves to database
- [ ] Statistics are tracked correctly
- [ ] Cross-device sync works

### ✅ Games
- [ ] All 4 games load and play correctly
- [ ] Game statistics save to database
- [ ] Achievements unlock properly

### ✅ Performance
- [ ] Page load times < 3 seconds
- [ ] Games run at 60 FPS
- [ ] Responsive design works on mobile

### ✅ PWA Features
- [ ] Service worker registers
- [ ] App is installable
- [ ] Offline functionality works

## Monitoring and Analytics

### 1. Error Monitoring
Add error tracking service integration in `public/supabase-init.js`:

```javascript
// Example: Sentry integration
if (isProduction) {
  Sentry.init({
    dsn: 'YOUR_SENTRY_DSN',
    environment: 'production'
  });
}
```

### 2. Performance Monitoring
Consider adding:
- Google Analytics
- Vercel Analytics
- Web Vitals tracking

### 3. Supabase Monitoring
Monitor in Supabase Dashboard:
- Database performance
- API usage
- Authentication metrics
- Storage usage

## Scaling Considerations

### Database Optimization
- Monitor query performance
- Add indexes as needed
- Consider read replicas for high traffic

### CDN and Caching
- Use CDN for static assets
- Configure proper cache headers
- Implement edge caching

### Performance Optimization
- Code splitting for large apps
- Lazy loading for game assets
- Image optimization

## Troubleshooting

### Common Issues

1. **Environment variables not loading**
   - Verify variable names start with `VITE_`
   - Check deployment platform configuration
   - Ensure build process includes env vars

2. **Supabase connection fails**
   - Verify URL and key are correct
   - Check CORS settings in Supabase
   - Ensure RLS policies allow operations

3. **Service worker not registering**
   - Check HTTPS requirement
   - Verify SW file path is correct
   - Check browser dev tools for errors

### Debug Mode
Enable debug logging by setting:
```javascript
localStorage.setItem('10types_debug', 'true');
```

## Security Notes

### Supabase Security
- Never expose service role key in frontend
- Use RLS policies for data protection
- Regularly rotate keys

### Content Security Policy
Consider adding CSP headers for additional security:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline';">
```

## Maintenance

### Regular Updates
- Keep dependencies updated
- Monitor Supabase changelog
- Update browser compatibility

### Backup Strategy
- Database: Supabase handles automated backups
- Code: Use Git with regular commits
- Environment config: Document all settings

---

For additional support, refer to:
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev/)