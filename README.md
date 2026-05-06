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

### Setup

```bash
cd BE
Install dependencies with Poetry

bash
poetry install
Run the FastAPI server

bash
poetry run cli webapi serve
📝 Note: The backend server will start at http://localhost:9000

Frontend Setup (Next.js)
Navigate to frontend directory

bash
cd frontend
Install dependencies with pnpm

bash
pnpm install
Set up environment variables

Create a .env file in the frontend root:

env
NEXT_PUBLIC_API_URL=http://localhost:9000/api/v1/assignments
NEXT_PUBLIC_TEACHER_ID=24234-234324
Run the Next.js development server

bash
pnpm run dev
📝 Note: The frontend will start at http://localhost:3000
```
<img width="1512" height="982" alt="image" src="https://github.com/user-attachments/assets/9b5743a3-47a3-4948-9a9c-fca6476f0efb" />
<img width="1512" height="982" alt="image" src="https://github.com/user-attachments/assets/f79a3013-8ee9-46f8-bdbe-64a6964f0933" />
<img width="1512" height="982" alt="image" src="https://github.com/user-attachments/assets/ac507826-66d9-4491-87af-a8ce23d3a8a2" />
<img width="1512" height="982" alt="image" src="https://github.com/user-attachments/assets/1abbdcc7-2ce2-436d-805f-a863fe1ca82c" />
