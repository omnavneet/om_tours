


# 🌍 OM Tours — AI-Powered Travel Planner

Plan smarter, travel better. **OM Tours** is an AI-powered travel planning platform that generates personalised travel itineraries based on your destination, budget, travel dates, and preferences.

The platform combines a modern web interface with an AI-powered backend to simplify trip planning and help travellers make the most of their journeys.

<p align="center">
  <a href="https://om-tours.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20OM%20Tours-blue?style=for-the-badge" alt="Live Demo"/>
  </a>
  <a href="https://github.com/ABarpanda/March-Cohort">
    <img src="https://img.shields.io/badge/Backend-Repository-green?style=for-the-badge&logo=github" alt="Backend Repository"/>
  </a>
</p>

## 🎥 Project Demo

[![OM Tours Demo](https://github.com/ABarpanda/om_tours/blob/main/public/Om-tours.mkv)](https://github.com/ABarpanda/om_tours/blob/main/public/Om-tours.mkv)

<!-- Alternatively, embed a video hosted using GitHub's video attachment feature here. -->

## ✨ Overview

Planning a trip often involves juggling destinations, travel dates, budgets, transportation, and personal preferences. OM Tours aims to simplify this process through AI-assisted itinerary generation.

Users can create an account, provide their travel requirements, and explore personalised itineraries designed around their needs.

### Key Features

- **AI-Powered Itinerary Generation:** Generate personalised travel plans based on user-provided requirements and preferences.
- **Personalised Travel Planning:** Tailor trips around destinations, travel dates, budgets, and interests.
- **User Authentication:** Account-based access to the platform.
- **Modern User Interface:** Responsive frontend with interactive components and smooth animations.
- **REST API Integration:** Dedicated backend for application logic and data handling.
- **API Documentation:** Interactive API documentation through Swagger UI and ReDoc.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 15, React 19, JavaScript |
| Styling & UI | Tailwind CSS, Material UI |
| Animations | Framer Motion |
| API Integration | Axios |
| Forms & Validation | React Hook Form, Zod |
| Backend | Python, FastAPI |
| Authentication | JWT |
| Database | MongoDB, Mongoose (frontend dependencies) |
| Deployment | Vercel, Render |

## 🏗️ Architecture

OM Tours follows a separate frontend/backend architecture.

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[API Requests]
    C --> D[FastAPI Backend]
    D --> E[Application Logic]
    E --> F[AI Itinerary Generation]
    E --> G[Data Layer]
    D --> H[REST API Response]
    H --> B
    B --> I[Personalised Travel Experience]
```

The frontend handles the user interface and communicates with the backend through REST APIs. The backend handles application logic, authentication, and itinerary-related processing.

## 🔗 Project Repositories

| Component | Repository |
|---|---|
| Frontend | [ABarpanda/om_tours](https://github.com/ABarpanda/om_tours) |
| Backend | [ABarpanda/March-Cohort](https://github.com/ABarpanda/March-Cohort) |

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Python 3.10+
- Git

### 1. Clone the Frontend

```bash
git clone https://github.com/ABarpanda/om_tours.git
cd om_tours
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the frontend root directory and configure the required application settings, including backend API connectivity and authentication credentials.

Refer to the application's configuration and authentication implementation for the exact variable names.

### 4. Run the Frontend

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:3000`

### 5. Set Up the Backend

In a separate terminal:

```bash
git clone https://github.com/ABarpanda/March-Cohort.git
cd March-Cohort
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn api.index:app --reload
```

The backend will be available at:

`http://localhost:8000`

### API Documentation

Once the backend is running, access the automatically generated API documentation:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## 🌐 Deployment

| Service | URL |
|---|---|
| Frontend | https://om-tours.vercel.app/ |
| Backend | https://march-cohort-kr64.onrender.com/ |
| API Documentation | https://march-cohort-kr64.onrender.com/docs |

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## 📄 License

Please refer to the repository for licensing information.

---

<p align="center">
  Made with ❤️ for smarter travel planning.
</p>
