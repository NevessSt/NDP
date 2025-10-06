# NDPC Data Protection Platform

A comprehensive data protection platform with role-based access control, AI-powered vulnerability detection, and real-time compliance monitoring.

## Features

### Core Functionality
- **Role-Based Access Control**: DPO, Departments, and Normal Users with specific permissions
- **AI-Powered Analysis**: Document scanning, vulnerability detection, and risk scoring
- **ROPA Management**: Record of Processing Activities tracking and oversight
- **Breach Monitoring**: Real-time incident reporting and management
- **Analytics Dashboard**: Comprehensive insights and reporting
- **Multi-language Support**: Internationalization ready
- **Real-time Chat**: Secure messaging between departments and DPO

### Architecture
- **Web Application**: Next.js with TypeScript
- **Mobile Application**: React Native with TypeScript
- **Backend**: Node.js with Express and MongoDB
- **Authentication**: JWT with role-based permissions
- **AI Integration**: OpenAI API for document analysis
- **Real-time Features**: Socket.io for chat and notifications

## Project Structure

```
NDPC/
├── web/                    # Next.js web application
├── mobile/                 # React Native mobile app
├── backend/               # Node.js API server
├── shared/                # Shared types and utilities
└── docs/                  # Documentation
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB
- React Native development environment (for mobile)

### Installation

1. Clone the repository
2. Install dependencies for each application:
   ```bash
   cd web && npm install
   cd ../mobile && npm install
   cd ../backend && npm install
   ```

3. Set up environment variables (see .env.example files)
4. Start the development servers

## Development

- Web: `cd web && npm run dev`
- Mobile: `cd mobile && npm run start`
- Backend: `cd backend && npm run dev`

## License

Private - NDPC Data Protection Platform