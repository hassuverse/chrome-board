# API Contracts & Integration Guide

## Backend Architecture
- **Framework**: NestJS (TypeScript)
- **Database**: MongoDB with Mongoose ODM
- **Port**: 8001
- **Base URL**: `${BACKEND_URL}/api`

## API Endpoints

### Tasks API
**Base Path**: `/api/tasks`

#### 1. Create Task
- **Method**: POST
- **Endpoint**: `/api/tasks`
- **Body**:
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "projectId": "string (required)",
  "priority": "high | medium | low (required)",
  "deadline": "YYYY-MM-DD (required)",
  "status": "todo | in-progress | done (optional, default: todo)"
}
```

#### 2. Get All Tasks
- **Method**: GET
- **Endpoint**: `/api/tasks`
- **Query Params**:
  - `projectId` (optional): Filter by project
  - `status` (optional): Filter by status
- **Response**: Array of task objects

#### 3. Get Task by ID
- **Method**: GET
- **Endpoint**: `/api/tasks/:id`
- **Response**: Single task object

#### 4. Update Task
- **Method**: PUT
- **Endpoint**: `/api/tasks/:id`
- **Body**: Same as Create (all fields optional)

#### 5. Delete Task
- **Method**: DELETE
- **Endpoint**: `/api/tasks/:id`
- **Response**: 204 No Content

### Projects API
**Base Path**: `/api/projects`

#### 1. Create Project
- **Method**: POST
- **Endpoint**: `/api/projects`
- **Body**:
```json
{
  "name": "string (required)",
  "color": "#hex (required)",
  "taskCount": "number (optional, default: 0)"
}
```

#### 2. Get All Projects
- **Method**: GET
- **Endpoint**: `/api/projects`
- **Response**: Array of project objects

## Frontend Integration Steps

### 1. Remove Mock Data
- Delete or comment out `mockData.js` imports
- Remove mock data state initialization

### 2. Create API Service
Create `/app/frontend/src/services/api.js`:
```javascript
import axios from 'axios';

const API_BASE = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const tasksAPI = {
  getAll: (projectId, status) => axios.get(`${API_BASE}/tasks`, { params: { projectId, status } }),
  create: (data) => axios.post(`${API_BASE}/tasks`, data),
  update: (id, data) => axios.put(`${API_BASE}/tasks/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE}/tasks/${id}`)
};

export const projectsAPI = {
  getAll: () => axios.get(`${API_BASE}/projects`),
  create: (data) => axios.post(`${API_BASE}/projects`, data)
};
```

### 3. Update Dashboard Component
Replace mock data with API calls:
- Use `useEffect` to fetch tasks and projects on mount
- Update CRUD operations to use API endpoints
- Handle loading and error states

### 4. Data Transformations
- MongoDB returns `_id` instead of `id` - map accordingly
- Dates are ISO strings - format as needed
- Add error handling and loading states

## Database Models

### Task Schema
```typescript
{
  _id: ObjectId,
  title: string,
  description: string,
  projectId: string,
  priority: 'high' | 'medium' | 'low',
  deadline: string,
  status: 'todo' | 'in-progress' | 'done',
  createdAt: Date,
  updatedAt: Date
}
```

### Project Schema
```typescript
{
  _id: ObjectId,
  name: string,
  color: string,
  taskCount: number,
  createdAt: Date,
  updatedAt: Date
}
```

## Implementation Plan

### Phase 1: Setup (Completed ✓)
- ✅ NestJS backend configured
- ✅ MongoDB schemas created
- ✅ REST API endpoints implemented
- ✅ CORS enabled
- ✅ Validation pipes configured

### Phase 2: Frontend Integration
1. Create API service layer
2. Update Dashboard to use real API
3. Replace mock projects with database projects
4. Implement proper error handling
5. Add loading states during API calls
6. Handle drag & drop status updates via API

### Phase 3: Testing
1. Test all CRUD operations
2. Verify drag & drop persistence
3. Test filters and search with backend
4. Verify data persistence across page reloads
