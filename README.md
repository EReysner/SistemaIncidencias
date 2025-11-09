# Incident Management System

Modern and responsive web system for comprehensive management of incidents, equipment, buildings, and classrooms, designed for educational institutions and organizations that require efficient control of their technological resources.

## Description

The Incident Management System is a web platform that allows efficient management of technological incidents, equipment inventory, users, technicians, and physical spaces. The system offers an intuitive experience with interactive dashboards, detailed reports, and complete support request management.

## Features

- Responsive design compatible with mobile, tablets, and desktop
- Complete incident management with status tracking
- Equipment inventory with location control
- User and technician administration
- Interactive reporting and statistics system
- Integrated incident calendar
- Request forms with validation
- Dashboard with real-time metrics
- Firebase integration for authentication

## Technologies Used

- **Frontend**: Vue.js 3, TypeScript, Bootstrap 5, Vite
- **Backend**: Node.js, Express, TypeScript, MySQL2
- **Database**: MySQL
- **Libraries**: Chart.js, Axios, Vue Router, FontAwesome, Firebase
- **Tools**: Zod (validation), Date-fns, Vue JSON Excel

## Project Structure

```
GestionIncidencias/
├── backend/                    # API Server
│   ├── src/
│   │   ├── config/            # Database configuration
│   │   ├── routes/            # API routes
│   │   ├── schema/            # Validation schemas
│   │   ├── services/          # Business logic
│   │   ├── types/             # Type definitions
│   │   └── index.ts           # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/                   # Vue.js Application
│   ├── src/
│   │   ├── api/               # API services
│   │   ├── components/        # Vue components
│   │   ├── firebase/          # Firebase configuration
│   │   ├── modulos/           # Application modules
│   │   ├── router/            # Route configuration
│   │   ├── views/             # Main views
│   │   └── main.ts            # Entry point
│   ├── package.json
│   └── vite.config.ts
└── package.json               # Workspace dependencies
```

## System Modules

- **Incident Management**: Creation, tracking, and resolution of incidents
- **Equipment Inventory**: Control of technological equipment and their location
- **User Administration**: System user management
- **Technician Management**: Technical staff control and assignments
- **Buildings and Classrooms**: Physical space administration
- **Departments**: Departmental organization
- **Reports**: Report generation and statistics
- **Requests**: Support request system
- **Problems**: Catalog of frequent problems

## Main Features

- Firebase authentication system
- Dashboard with interactive statistics using Chart.js
- Visual incident calendar
- Advanced filters and searches
- Data export to Excel
- Forms with real-time validation
- Incident status management
- Automatic technician assignment
- Customizable reports

## Installation and Setup

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/EReysner/GestionIncidencias.git
   cd GestionIncidencias
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure the database**
   - Create a MySQL database
   - Configure the connection in `backend/src/config/database.ts`

5. **Configure Firebase**
   - Create a project in Firebase Console
   - Configure credentials in `frontend/src/firebase/config.js`

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend application**
   ```bash
   cd frontend
   npm run dev
   ```
