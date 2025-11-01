# Frontend Development Guide

## 🚀 Services Running

- **Backend API:** http://localhost:8065/api/v4/
- **Frontend App:** http://localhost:8065
- **WebSocket:** ws://localhost:8065/api/v4/websocket

## 📁 Key Frontend Directories

### Components (React UI)
```
/webapp/channels/src/components/
├── channel_view/          # Main chat interface
├── post/                  # Message/post components
├── sidebar/               # Left sidebar (channels list)
├── global_header/         # Top navigation bar
├── user_settings/         # User settings modal
└── admin_console/         # Admin panel
```

### Actions (Redux/API)
```
/webapp/channels/src/actions/
├── post_actions.ts        # Create, edit, delete posts
├── channel_actions.ts     # Channel CRUD operations
├── user_actions.ts        # User management
├── websocket_actions.jsx  # Real-time updates
└── team_actions.ts        # Team/organization ops
```

### Styles (SASS/CSS)
```
/webapp/channels/src/sass/
├── styles.scss           # Main stylesheet
├── layout/               # Layout styles
└── components/           # Component-specific styles
```

## 🛠️ Development Workflow

### 1. Make Changes
```bash
# Edit any file in /webapp/channels/src/
code /Users/vatsal/mattermost/webapp/channels/src/components/
```

### 2. Auto-Reload
- Frontend changes: Auto-reload (webpack hot module replacement)
- Backend changes: Server auto-restarts

### 3. Test Changes
- Open http://localhost:8065
- Changes appear automatically!

## 📝 Common Tasks

### Add a New Component
```typescript
// /webapp/channels/src/components/my_component/my_component.tsx
import React from 'react';

export default function MyComponent() {
    return (
        <div className="my-component">
            <h1>Hello World!</h1>
        </div>
    );
}
```

### Add Styles
```scss
// /webapp/channels/src/components/my_component/my_component.scss
.my-component {
    h1 {
        color: blue;
        font-size: 24px;
    }
}
```

### Connect to Redux
```typescript
import {useSelector, useDispatch} from 'react-redux';

export default function MyComponent() {
    const currentUser = useSelector((state) => state.entities.users.currentUserId);
    const dispatch = useDispatch();
    
    // Your component logic
}
```

## 🎨 Customization Ideas

### 1. Custom Theme
Edit: `/webapp/channels/src/sass/styles.scss`

### 2. New Chat Feature
Edit: `/webapp/channels/src/components/post/`

### 3. Custom Sidebar
Edit: `/webapp/channels/src/components/sidebar/`

### 4. Modified Header
Edit: `/webapp/channels/src/components/global_header/`

## 🔍 Debugging

### Browser Console
- Press F12 to open DevTools
- Check Console for errors
- Use React DevTools extension

### Redux DevTools
- Install Redux DevTools browser extension
- View state changes in real-time

### Backend Logs
- Check terminal output for API errors
- Logs show all HTTP requests

## 📚 Useful Commands

```bash
# Check if services are running
curl http://localhost:8065/api/v4/system/ping

# Stop services
# Press Ctrl+C in the terminal

# Restart services
make -C server run

# Check git status
git status

# Commit changes
git add .
git commit -m "Your message"
git push origin feature/frontend-customization
```

## 🌐 Access Points

- **Main App:** http://localhost:8065
- **Email Test:** http://localhost:9001 (Inbucket)
- **MinIO:** http://localhost:9000
- **Grafana:** http://localhost:3000

## 🔑 Test Users

Create users at: http://localhost:8065 (Sign up page)

Or use the script:
```bash
./scripts/create-test-users.sh
```

## 💡 Pro Tips

1. **Hot Reload:** Save files and see changes instantly!
2. **Component Inspector:** Use React DevTools to inspect components
3. **Redux State:** Use Redux DevTools to track state changes
4. **Network Tab:** Monitor API calls in browser DevTools
5. **Console Logs:** Add `console.log()` for debugging

## 🐛 Troubleshooting

### Frontend not loading?
- Check webpack build completed (100%)
- Clear browser cache
- Check browser console for errors

### Backend API errors?
- Check terminal logs
- Verify database is running
- Check config.json settings

### Port already in use?
```bash
# Find and kill process
lsof -ti:8065 | xargs kill -9
```

## 🎯 Current Branch

You're on: `feature/frontend-customization`

```bash
# View branch
git branch

# Create new branch
git checkout -b my-new-feature
```

## 📖 Documentation

- Mattermost Docs: https://docs.mattermost.com
- React Docs: https://react.dev
- Redux Toolkit: https://redux-toolkit.js.org

---

Happy coding! 🚀
