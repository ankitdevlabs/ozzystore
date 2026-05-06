# 🎮 Ozzystory Assignment System

A magical full-stack application that helps teachers create personalized learning adventures and empowers students to engage with supportive digital activities. Built with FastAPI and Next.js.

## ✨ Features

### For Teachers 👩‍🏫
- Create and assign interactive activities (Sentence Matching & Choose Story Path)
- Add personalized encouragement notes for students
- Track recent assignments in real-time
- Beautiful dashboard with activity insights
- Visual activity cards with hover effects

### For Students 🎯
- Simple name selection to access personal tasks
- View assigned activities with beautiful UI
- Activity-specific interactive content
- Progress tracking for completed tasks
- Engaging visual storytelling elements

## 🚀 Quick Start Guide

### Prerequisites

- **Python 3.12+** with Poetry
- **Node.js 18+** with pnpm
- Git (optional)

### Backend Setup (FastAPI)

1. **Navigate to backend directory**
```bash
cd BE
```

###Install dependencies with Poetry
```
poetry install
```
BE server
```
poetry run cli webapi serve
```

The backend server will start at http://localhost:9000

📝 Note: The backend uses JSON file storage. First run will automatically create ozzy_store/data.json with sample data.


Frontend Setup (Next.js)
Navigate to frontend directory

```cd frontend```

###Install dependencies with pnpm
```pnpm install```


Set up environment variables

Create a .env file in the frontend root:
```NEXT_PUBLIC_API_URL=http://localhost:9000/api/v1/assignments
NEXT_PUBLIC_TEACHER_ID=24234-234324
```

####Run the Next.js development server
```pnpm run dev
```

