# Mattermost API Documentation for RL-Based Organization Data Analysis

## Setup for Railway Deployment

The Dockerfile.railway has been created to properly build and deploy your Mattermost server on Railway. It handles both the backend server and frontend assets.

## Key Configuration for Deployment

### Environment Variables (to be set in Railway dashboard)
```
MM_SQLSETTINGS_DRIVERNAME=postgres
MM_SQLSETTINGS_DATASOURCE=postgres://user:password@host:port/database_name?sslmode=disable
MM_SERVICESETTINGS_SITEURL=https://your-app-name.onrender.com
MM_SERVICESETTINGS_LISTENADDRESS=:8065
MM_FILESETTINGS_DRIVERNAME=local
MM_FILESETTINGS_DIRECTORY=/mattermost/data
PORT=8065
```

## API Categories for RL Analysis

### 1. User Behavior Analysis
- `/api/v4/users/me` - Current user info
- `/api/v4/users/{id}` - User data
- `/api/v4/users/{id}/teams` - User's teams
- `/api/v4/users/status` - User statuses
- `/api/v4/users/{id}/preferences` - User preferences

### 2. Communication Patterns
- `/api/v4/channels/{id}/posts` - Posts in a channel
- `/api/v4/posts/{id}/thread` - Thread discussions  
- `/api/v4/channels/{id}/members` - Channel membership
- `/api/v4/channels/{id}/stats` - Channel statistics

### 3. Content Analysis
- `/api/v4/posts` - Create/read posts
- `/api/v4/files/{id}/download` - Download files
- `/api/v4/posts/{post_id}/reactions` - Post reactions
- `/api/v4/emoji` - Custom emojis

### 4. Team Dynamics
- `/api/v4/teams` - List of teams
- `/api/v4/teams/{id}` - Team details
- `/api/v4/teams/{id}/members` - Team members
- `/api/v4/teams/{id}/stats` - Team statistics

## Data Points for RL Model

The following data points from these APIs would be valuable for your RL-based organization analysis:

### User-Level Features:
- Activity patterns (login/logout times)
- Communication frequency (posts per day)
- Channel engagement (channels participated in)
- Response times to messages
- Content creation (posts, files, reactions)

### Team-Level Features:
- Team size and structure
- Communication flow between team members
- Channel utilization within teams
- Team performance indicators
- Cross-team collaboration patterns

### Content Features:
- Message sentiment and content analysis
- File sharing patterns
- Use of reactions and emojis
- Thread engagement levels
- Information propagation paths

## API Usage Patterns for Data Collection

### 1. Real-time Monitoring
Use WebSocket connections to monitor live activity:
- `/api/v4/websocket` - Real-time updates

### 2. Batch Data Collection
For RL training data:
1. Poll `/api/v4/posts` with date filters
2. Collect user activity from `/api/v4/users/status`
3. Gather team metrics from `/api/v4/teams/{id}/stats`

### 3. Event-Based Triggers
- User joins/leaves team - affects team dynamics
- New post creation - communication event
- File upload - information sharing event
- Reaction added - sentiment indicator

## Authentication

For all requests, you'll need to include an authentication header:
```
Authorization: Bearer {session_token}
```

You can get a session token by logging in with:
```
POST /api/v4/users/login
{
  "login_id": "username_or_email",
  "password": "password"
}
```

## Configuration for RL Integration

### Required Settings for Data Collection
1. Enable API access in config.json:
   - Set `ServiceSettings.EnableAPIv4` to `true`
   - Set `ServiceSettings.EnableLinkPreviews` to `true`
   - Set `FileSettings.EnablePublicLink` to `true` (if analyzing file sharing)

### Database Direct Access (Alternative)
For more direct data access, you might also connect to the PostgreSQL database directly, with tables like:
- `Users` - User accounts
- `Posts` - Message content
- `Channels` - Communication channels
- `Teams` - Organization teams
- `ChannelMembers` - User-channel relationships
- `TeamMembers` - User-team relationships

## Running the Service
Once deployed on Railway:
1. The server will be accessible at your Railway URL
2. Use the API endpoints above to collect organization data
3. Process the data to train your RL model
4. The collected data can help understand:
   - Communication patterns
   - Team effectiveness metrics
   - Information flow in the organization
   - User engagement patterns
   - Content sharing behaviors

## Troubleshooting
- If API calls return 401, verify your authentication token
- If endpoints return 404, check that the feature is enabled in config.json
- For performance issues, consider rate limiting your data collection requests
- Monitor `/api/v4/system/ping` to verify the server is healthy