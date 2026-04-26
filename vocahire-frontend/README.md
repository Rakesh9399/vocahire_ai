# Vocahire Frontend

A modern React-based frontend application for the Vocahire platform, designed to facilitate hiring processes through interactive interviews, user management, and analytics.

## Features

- **User Authentication**: Sign up, sign in, forgot password, and reset password functionality
- **Interview Management**: Start interviews, record audio/video, speech-to-text conversion
- **User Profiles**: Manage user information, addresses, and metadata
- **Dashboard**: Home dashboard with metrics and charts
- **Charts and Analytics**: Bar charts, line charts, and other visualizations using ApexCharts
- **Responsive UI**: Built with Tailwind CSS for a modern, responsive design
- **Calendar Integration**: FullCalendar for scheduling and event management
- **File Uploads**: Drag-and-drop file uploads with React Dropzone
- **Notifications**: Toast notifications with React Hot Toast
- **Routing**: Client-side routing with React Router

## Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: ApexCharts, React ApexCharts
- **Calendar**: FullCalendar
- **Maps**: React JVectorMap
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Icons**: Custom icon library
- **Linting**: ESLint
- **TypeScript Support**: Configured with TypeScript types

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd vocahire-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run lint` - Run ESLint to check for code issues
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── api/              # API service functions
├── assets/           # Static assets
├── components/       # Reusable UI components
│   ├── auth/         # Authentication components
│   ├── common/       # Common UI elements
│   ├── charts/       # Chart components
│   ├── form/         # Form components
│   ├── header/       # Header and navigation
│   ├── tables/       # Table components
│   └── ui/           # UI library components
├── context/          # React context providers
├── hooks/            # Custom React hooks
├── icons/            # Icon components
├── layout/           # Layout components
├── pages/            # Page components
├── utils/            # Utility functions
└── main.jsx          # Application entry point
```

## API Integration

The application integrates with backend APIs for:
- User authentication and management
- Interview processing and media handling
- Speech-to-text services
- User profile data

Configure API endpoints in the `api/` directory files.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is private and proprietary. All rights reserved.
