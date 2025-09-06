# SRLMS - Self-Regulated Learning Management System

![SRLMS Logo](public/logo.png)

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

**SRLMS (Self-Regulated Learning Management System)** is a comprehensive educational platform designed to enhance self-regulated learning for students while providing powerful tools for lecturers to manage courses, assignments, and track student progress. The system promotes autonomous learning by providing analytics, goal setting, and personalized learning pathways.

### Key Objectives
- **Enhance Self-Regulated Learning**: Help students develop autonomous learning skills
- **Provide Analytics**: Comprehensive dashboards for both students and lecturers
- **Streamline Course Management**: Efficient tools for course and assignment management
- **Track Progress**: Real-time monitoring of student performance and engagement
- **Facilitate Communication**: Seamless interaction between students and lecturers

## ✨ Features

### 🎓 For Students
- **Personal Dashboard**: Comprehensive overview of courses, assignments, and progress
- **Assignment Management**: View, submit, and track assignment progress
- **Performance Analytics**: Charts and graphs showing learning progress
- **Goal Setting**: Set and track personal learning objectives
- **Course Enrollment**: Easy course discovery and enrollment
- **Mobile Responsive**: Access learning materials on any device

### 👨‍🏫 For Lecturers
- **Lecturer Dashboard**: Complete overview of courses and student performance
- **Course Management**: Create and manage multiple courses
- **Assignment Creation**: Rich assignment creation with various question types
- **Student Analytics**: Detailed insights into student performance
- **Grade Management**: Efficient grading and feedback system
- **Notification System**: Send announcements and updates to students

### 🔐 Authentication & Security
- **Role-Based Access Control**: Separate interfaces for students, lecturers, and admins
- **Secure Authentication**: JWT-based authentication system
- **Password Security**: Password visibility toggles and secure validation
- **Protected Routes**: Secure access to authenticated content

### 📊 Analytics & Reporting
- **Performance Charts**: Visual representation of student progress
- **Course Analytics**: Insights into course engagement and completion
- **Assignment Statistics**: Detailed assignment performance metrics
- **Radar Charts**: Multi-dimensional performance analysis

## 🛠 Tech Stack

### Frontend
- **React 19.1.0** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Redux Toolkit** - State management
- **React Router Dom** - Client-side routing
- **React Bootstrap** - UI components and responsive design
- **Chart.js & React-ChartJS-2** - Data visualization
- **Material-UI** - Additional UI components
- **Formik & Yup** - Form handling and validation
- **Axios** - HTTP client for API calls
- **React Toastify** - Notification system

### Backend
- **Django 5.1** - Python web framework
- **Django REST Framework** - API development
- **SQLite** - Database (development)
- **JWT Authentication** - Secure token-based auth
- **CORS Headers** - Cross-origin resource sharing

### Styling & UI
- **Bootstrap 5.3.6** - CSS framework
- **Custom CSS** - Responsive design and animations
- **Font Awesome** - Icon library
- **Google Fonts** - Typography (Heebo & Nunito)
- **Owl Carousel** - Interactive carousels
- **WOW.js** - Scroll animations

## 📁 Project Structure

```
SRLMS/
├── 📁 public/                 # Static assets
│   ├── 📁 css/               # Stylesheets
│   ├── 📁 img/               # Images
│   ├── 📁 js/                # JavaScript files
│   ├── 📁 lib/               # Third-party libraries
│   └── 🖼️ logo.png           # Application logos
├── 📁 src/                   # React application source
│   ├── 📁 api/               # API client configuration
│   ├── 📁 assets/            # React assets
│   ├── 📁 components/        # Reusable components
│   │   ├── 📁 charts/        # Chart components
│   │   ├── 📁 dashboard/     # Dashboard components
│   │   └── 📁 registration/  # Registration components
│   ├── 📁 pages/             # Page components
│   ├── 📁 redux/             # State management
│   ├── 📁 routes/            # Route configurations
│   └── 📄 main.tsx           # Application entry point
├── 📁 srlms_backend/         # Django backend
│   ├── 📁 srlms_backend/     # Django project
│   │   ├── 📄 models.py      # Database models
│   │   ├── 📄 views.py       # API views
│   │   ├── 📄 serializers.py # Data serializers
│   │   └── 📄 settings.py    # Django settings
│   ├── 📄 manage.py          # Django management
│   └── 📁 static/            # Static files
├── 📄 package.json           # Node.js dependencies
├── 📄 vite.config.ts         # Vite configuration
├── 📄 tsconfig.json          # TypeScript configuration
└── 📄 README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Python** (v3.8 or higher)
- **pip** (Python package manager)

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/your-username/srlms.git
cd srlms
```

#### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

#### 3. Backend Setup
```bash
# Navigate to backend directory
cd srlms_backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install django
pip install djangorestframework
pip install django-cors-headers
pip install djangorestframework-simplejwt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Start backend server
python manage.py runserver
```

## 💻 Usage

### Development Servers
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin

### Default User Roles
1. **Student**: Register as a student to access learning materials
2. **Lecturer**: Create courses and manage assignments
3. **Admin**: System administration (via Django admin)

### Key Pages
- **Welcome Page**: Landing page with system overview
- **Login/Register**: Authentication with role selection
- **Student Dashboard**: Personal learning overview
- **Lecturer Dashboard**: Course and student management
- **Assignments**: Create, view, and submit assignments
- **Analytics**: Performance tracking and insights

## 📡 API Documentation

### Authentication Endpoints
```
POST /api/token/           # Login
POST /api/token/refresh/   # Refresh token
POST /api/register/        # User registration
```

### Student Endpoints
```
GET  /api/student/dashboard/     # Student dashboard data
GET  /api/assignments/           # List assignments
POST /api/assignments/submit/    # Submit assignment
GET  /api/courses/enrolled/      # Enrolled courses
```

### Lecturer Endpoints
```
GET  /api/lecturer/dashboard/    # Lecturer dashboard
POST /api/courses/create/        # Create course
POST /api/assignments/create/    # Create assignment
GET  /api/students/analytics/    # Student analytics
```

## 🖼️ Screenshots

### Student Dashboard
![Student Dashboard](public/img/student-dashboard.png)

### Lecturer Dashboard
![Lecturer Dashboard](public/img/lecturer-dashboard.png)

### Assignment Management
![Assignments](public/img/assignments.png)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Follow the existing code style

### Code Style
- Use TypeScript for type safety
- Follow React functional component patterns
- Use Redux Toolkit for state management
- Follow Django REST framework conventions

## 🐛 Known Issues
- [ ] Mobile responsive improvements needed
- [ ] Real-time notifications implementation
- [ ] Advanced search functionality
- [ ] Bulk operations for assignments

## 🔮 Roadmap
- [ ] Real-time chat system
- [ ] Advanced analytics with AI insights
- [ ] Mobile application (React Native)
- [ ] Integration with external LMS platforms
- [ ] Advanced assessment tools
- [ ] Gamification features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

**Lead Developer**: Alpha Zigara  
**Company**: DubZig Technologies  
**Website**: [www.dubzig.co.zw](http://www.dubzig.co.zw)  
**Email**: [info@dubzig.co.zw](mailto:info@dubzig.co.zw)  
**Phone**: +263717865911  

### Development Team
- **Full-stack Development**: Complete system architecture and implementation
- **UI/UX Design**: Modern, responsive interface design  
- **Backend Development**: Django REST API and database design
- **Frontend Development**: React TypeScript application

## 📞 Support & Contact

For technical support, feature requests, or general inquiries:

📧 **Email**: [info@dubzig.co.zw](mailto:info@dubzig.co.zw)  
📱 **Phone**: +263717865911  
🌐 **Website**: [www.dubzig.co.zw](http://www.dubzig.co.zw)  
🐛 **Issues**: Create an issue in this repository  

### Business Inquiries
For custom development, consultations, or partnership opportunities, please contact Alpha Zigara directly through any of the above channels.

---

**Built with ❤️ for better education and self-regulated learning**
