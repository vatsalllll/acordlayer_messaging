# Mattermost API Endpoints for RL-Based Organization Data Analysis

## Authentication
- `POST /api/v4/users/login` - User login
- `POST /api/v4/users/logout` - User logout
- `GET /api/v4/users/ids` - Get user IDs
- `GET /api/v4/users/me` - Get current user

## Users
- `GET /api/v4/users` - Get users list
- `GET /api/v4/users/{id}` - Get user by ID
- `GET /api/v4/users/username/{username}` - Get user by username
- `GET /api/v4/users/email/{email}` - Get user by email
- `GET /api/v4/users/search` - Search users
- `GET /api/v4/users/{id}/teams` - Get user teams
- `GET /api/v4/users/{id}/channels` - Get user channels

## Teams
- `GET /api/v4/teams` - Get teams list
- `GET /api/v4/teams/{id}` - Get team by ID
- `GET /api/v4/teams/name/{name}` - Get team by name
- `GET /api/v4/teams/{id}/channels` - Get team channels
- `GET /api/v4/teams/{id}/members` - Get team members
- `GET /api/v4/teams/{id}/stats` - Get team stats

## Channels
- `GET /api/v4/channels` - Get user channels
- `GET /api/v4/channels/{id}` - Get channel by ID
- `GET /api/v4/teams/{team_id}/channels` - Get channels in a team
- `GET /api/v4/channels/{id}/members` - Get channel members
- `GET /api/v4/channels/{id}/stats` - Get channel stats

## Posts
- `GET /api/v4/channels/{channel_id}/posts` - Get posts in a channel
- `GET /api/v4/posts/{id}` - Get post by ID
- `GET /api/v4/posts/{id}/thread` - Get post thread
- `POST /api/v4/posts` - Create a post
- `PUT /api/v4/posts/{id}` - Update a post
- `DELETE /api/v4/posts/{id}` - Delete a post

## Files
- `GET /api/v4/files/{id}` - Get file info
- `GET /api/v4/files/{id}/download` - Download file
- `POST /api/v4/files` - Upload file

## System
- `GET /api/v4/system/ping` - Health check
- `GET /api/v4/system/timezone` - Get server timezone
- `GET /api/v4/config` - Get system config
- `GET /api/v4/license/client` - Get client license

## Preferences
- `GET /api/v4/users/{id}/preferences` - Get user preferences
- `PUT /api/v4/users/{id}/preferences` - Update user preferences

## Status
- `GET /api/v4/users/status` - Get multiple user statuses
- `GET /api/v4/users/{id}/status` - Get user status

## Webhooks
- `GET /api/v4/hooks/incoming` - Get incoming webhooks
- `POST /api/v4/hooks/incoming` - Create incoming webhook
- `GET /api/v4/hooks/outgoing` - Get outgoing webhooks
- `POST /api/v4/hooks/outgoing` - Create outgoing webhook

## Compliance
- `GET /api/v4/compliance/reports` - Get compliance reports
- `POST /api/v4/compliance/reports` - Create compliance report

## Elasticsearch
- `GET /api/v4/elasticsearch/posts` - Test Elasticsearch posts
- `POST /api/v4/elasticsearch/posts` - Test Elasticsearch post indexing

## Analytics
- `GET /api/v4/analytics/old` - Get analytics (old endpoint)
- `GET /api/v4/analytics` - Get analytics (new endpoint)

## Reactions
- `GET /api/v4/posts/{post_id}/reactions` - Get post reactions
- `POST /api/v4/posts/{post_id}/reactions` - Add reaction to post
- `DELETE /api/v4/posts/{post_id}/reactions/{user_id}/{emoji}` - Remove reaction

## Emojis
- `GET /api/v4/emoji` - Get custom emojis
- `GET /api/v4/emoji/{id}` - Get custom emoji by ID
- `POST /api/v4/emoji` - Create custom emoji

## Schemes
- `GET /api/v4/schemes` - Get schemes
- `GET /api/v4/schemes/{id}` - Get scheme by ID
- `GET /api/v4/schemes/{id}/teams` - Get teams with scheme
- `GET /api/v4/schemes/{id}/channels` - Get channels with scheme

## Roles
- `GET /api/v4/roles` - Get roles
- `GET /api/v4/roles/{role_id}` - Get role by ID

## Cluster
- `GET /api/v4/cluster/status` - Get cluster status

## Jobs
- `GET /api/v4/jobs` - Get jobs
- `GET /api/v4/jobs/{id}` - Get job by ID
- `POST /api/v4/jobs` - Create job
- `POST /api/v4/jobs/{id}/cancel` - Cancel job

## Plugins
- `GET /api/v4/plugins` - Get plugins
- `POST /api/v4/plugins` - Upload plugin
- `DELETE /api/v4/plugins/{id}` - Remove plugin

## OAuth
- `GET /api/v4/oauth/apps` - Get OAuth apps
- `POST /api/v4/oauth/apps` - Register OAuth app
- `GET /api/v4/oauth/apps/{id}` - Get OAuth app by ID

## Websockets
- `GET /api/v4/websocket` - WebSocket connection endpoint

## Integration Endpoints for RL Analysis
The following endpoints would be particularly useful for your reinforcement learning project focused on organization data:

### User Activity & Engagement
- `/api/v4/users/{id}/teams`
- `/api/v4/channels/{id}/stats`
- `/api/v4/teams/{id}/stats`

### Communication Patterns
- `/api/v4/channels/{channel_id}/posts`
- `/api/v4/posts/{id}/thread`
- `/api/v4/users/status`

### Content Analysis
- `/api/v4/posts`
- `/api/v4/files/{id}/download`
- `/api/v4/reactions`

### Organization Structure
- `/api/v4/teams`
- `/api/v4/teams/{id}/members`
- `/api/v4/channels/{id}/members`

## Authentication for API calls
Most endpoints require authentication. Include the Authorization header:
```
Authorization: Bearer {user_token}
```

## Notes for RL Implementation
1. Use the `/system/ping` endpoint to verify connectivity
2. The `/analytics` endpoints provide aggregated data that might be useful
3. For user patterns, combine `/users`, `/posts`, and `/reactions` data
4. Use `/status` endpoints to understand user availability
5. Monitor `/jobs` for background processing tasks