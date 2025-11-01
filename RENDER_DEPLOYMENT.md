# Deploying Mattermost to Render

This guide will help you deploy the Mattermost server to Render.com.

## Prerequisites

1. A [Render](https://render.com) account (free tier available)
2. A GitHub account with this repository pushed
3. PostgreSQL database (provided by Render)

## Deployment Options

### Option 1: Using Blueprint (render.yaml) - Recommended

#### Step 1: Push Your Code to GitHub
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit for Render deployment"

# Create a new repository on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin master
```

#### Step 2: Create New Blueprint on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub repository
4. Render will automatically detect the `render.yaml` file
5. Click **"Apply"** to create all services

#### Step 3: Configure Environment Variables

After deployment, go to your web service and add:

**Required Environment Variables:**
- `MM_SERVICESETTINGS_SITEURL`: Your Render URL (e.g., `https://your-app.onrender.com`)
- `MM_SQLSETTINGS_DATASOURCE`: Auto-configured from database
- `MM_FILESETTINGS_DRIVERNAME`: `local` (or configure S3/MinIO for production)

**Optional Environment Variables:**
- `MM_EMAILSETTINGS_SMTPSERVER`: Your SMTP server
- `MM_EMAILSETTINGS_SMTPPORT`: SMTP port
- `MM_EMAILSETTINGS_SMTPUSERNAME`: SMTP username
- `MM_EMAILSETTINGS_SMTPPASSWORD`: SMTP password (use secret)

#### Step 4: Access Your Deployment

Once deployed, access your Mattermost instance at:
```
https://your-app-name.onrender.com
```

---

### Option 2: Manual Deployment

#### Step 1: Create PostgreSQL Database

1. Go to Render Dashboard
2. Click **"New +"** → **"PostgreSQL"**
3. Configure:
   - Name: `mattermost-db`
   - Database: `mattermost`
   - User: `mattermost`
   - Region: Select closest to you
   - Plan: **Starter** (free) or higher
4. Click **"Create Database"**
5. Copy the **Internal Database URL**

#### Step 2: Create Web Service

1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `mattermost-server`
   - **Region**: Same as database
   - **Branch**: `master`
   - **Root Directory**: `server`
   - **Environment**: `Docker`
   - **Dockerfile Path**: `./build/Dockerfile`
   - **Plan**: **Starter** or higher

#### Step 3: Add Environment Variables

Click **"Advanced"** and add these environment variables:

```bash
# Database Configuration
MM_SQLSETTINGS_DRIVERNAME=postgres
MM_SQLSETTINGS_DATASOURCE=<YOUR_DATABASE_INTERNAL_URL>

# Server Configuration
MM_SERVICESETTINGS_SITEURL=https://your-app.onrender.com
MM_SERVICESETTINGS_LISTENADDRESS=:8065
PORT=8065

# File Storage (Local - for testing)
MM_FILESETTINGS_DRIVERNAME=local
MM_FILESETTINGS_DIRECTORY=/mattermost/data

# Security
MM_SERVICESETTINGS_ENABLEDEVELOPER=false

# Optional: Email Configuration
MM_EMAILSETTINGS_ENABLESIGNUPWITHEMAIL=true
MM_EMAILSETTINGS_SMTPSERVER=smtp.gmail.com
MM_EMAILSETTINGS_SMTPPORT=587
MM_EMAILSETTINGS_SMTPUSERNAME=your-email@gmail.com
MM_EMAILSETTINGS_SMTPPASSWORD=your-app-password
MM_EMAILSETTINGS_FEEDBACKEMAIL=your-email@gmail.com
```

#### Step 4: Add Disk Storage

1. Scroll to **"Disk"** section
2. Click **"Add Disk"**
3. Configure:
   - **Name**: `mattermost-data`
   - **Mount Path**: `/mattermost/data`
   - **Size**: 10 GB (minimum)

#### Step 5: Deploy

1. Click **"Create Web Service"**
2. Wait for deployment to complete (5-10 minutes)
3. Check logs for any errors

---

## Production Recommendations

### 1. Use Object Storage (S3/MinIO)

For production, use external object storage instead of disk:

```bash
# AWS S3 Configuration
MM_FILESETTINGS_DRIVERNAME=amazons3
MM_FILESETTINGS_AMAZONS3ACCESSKEYID=<your-access-key>
MM_FILESETTINGS_AMAZONS3SECRETACCESSKEY=<your-secret-key>
MM_FILESETTINGS_AMAZONS3BUCKET=mattermost-files
MM_FILESETTINGS_AMAZONS3REGION=us-east-1
```

### 2. Use Redis for Caching (Optional)

Add a Redis instance for better performance:

1. Create Redis instance on Render
2. Add environment variables:

```bash
MM_CACHESETTINGS_ENABLE=true
MM_CACHESETTINGS_DRIVERNAME=redis
MM_CACHESETTINGS_REDISADDRESS=<redis-internal-url>:6379
```

### 3. Configure Email

Set up SMTP for notifications:

```bash
MM_EMAILSETTINGS_ENABLESIGNUPWITHEMAIL=true
MM_EMAILSETTINGS_SMTPSERVER=smtp.sendgrid.net
MM_EMAILSETTINGS_SMTPPORT=587
MM_EMAILSETTINGS_CONNECTIONSECURITY=STARTTLS
MM_EMAILSETTINGS_SMTPUSERNAME=apikey
MM_EMAILSETTINGS_SMTPPASSWORD=<sendgrid-api-key>
```

### 4. Enable HTTPS

Render automatically provides SSL certificates. Just set:

```bash
MM_SERVICESETTINGS_SITEURL=https://your-app.onrender.com
MM_SERVICESETTINGS_TLSSSTRICTTRANSPORT=true
```

### 5. Database Backups

- Enable automated backups in Render PostgreSQL settings
- Consider upgrading to a paid plan for daily backups

---

## Troubleshooting

### Server Won't Start

Check logs for errors:
```bash
# In Render dashboard → Logs
```

Common issues:
- Database connection string incorrect
- SiteURL not set
- Port mismatch (must be 8065)

### Database Connection Issues

Ensure you're using the **Internal Database URL** format:
```
postgres://user:password@host:5432/database
```

### File Upload Issues

If using local storage, ensure:
- Disk is properly mounted at `/mattermost/data`
- Sufficient disk space available

### Memory Issues

Free tier has limited memory. Upgrade to Starter plan or higher for production use.

---

## Cost Estimation

### Free Tier Limitations
- Web Service: Sleeps after 15 minutes of inactivity
- PostgreSQL: 90 days of inactivity deletes data
- 750 hours/month compute time
- Not suitable for production

### Recommended Production Setup
- **Web Service**: Starter ($7/month) or Standard ($25/month)
- **PostgreSQL**: Starter ($7/month) or Standard ($20/month)
- **Disk**: 10GB included, extra storage ~$0.25/GB/month
- **Total**: ~$15-50/month depending on requirements

---

## Scaling Considerations

1. **Horizontal Scaling**: Render doesn't support multiple instances easily for Mattermost due to websocket requirements
2. **Vertical Scaling**: Upgrade to higher tier plans for more CPU/RAM
3. **Database Scaling**: Upgrade PostgreSQL plan as data grows
4. **CDN**: Use Cloudflare for static asset caching

---

## Alternative: Render + External Services

For better performance, consider:
- Database: [Supabase](https://supabase.com) (free tier available)
- Object Storage: [Cloudflare R2](https://www.cloudflare.com/products/r2/) (10GB free)
- Email: [SendGrid](https://sendgrid.com) (100 emails/day free)
- Redis: [Upstash](https://upstash.com) (10K requests/day free)

---

## Next Steps After Deployment

1. **Create Admin Account**: Visit your URL and create the first account
2. **Configure System Console**: Set up teams, channels, permissions
3. **Set Up Integrations**: Configure webhooks, slash commands
4. **Enable Plugins**: Install plugins from marketplace
5. **Set Up Monitoring**: Configure health checks and alerts
6. **Backup Strategy**: Set up regular database backups

---

## Support

- [Render Documentation](https://render.com/docs)
- [Mattermost Documentation](https://docs.mattermost.com)
- [Mattermost Community](https://community.mattermost.com)

---

## Security Checklist

- [ ] Set strong admin password
- [ ] Configure HTTPS (automatic on Render)
- [ ] Enable rate limiting
- [ ] Set up email verification
- [ ] Configure CORS properly
- [ ] Disable developer mode in production
- [ ] Set up regular backups
- [ ] Monitor security alerts
- [ ] Keep Mattermost updated

