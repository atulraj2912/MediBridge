# MediBridge - Modern Healthcare Management Platform

## 🏥 Problem Statement

Healthcare systems worldwide face significant challenges in providing efficient, accessible, and user-friendly medical services. Key issues include:

### Current Healthcare Challenges
- **Fragmented Patient Experience**: Patients struggle with disconnected healthcare services, making it difficult to manage appointments, prescriptions, and medical records in one place
- **Limited Digital Access**: Many healthcare systems lack modern digital interfaces, forcing patients to rely on phone calls and physical visits for basic tasks
- **Poor Communication**: Lack of real-time communication channels between patients and healthcare providers leads to delayed responses and missed opportunities for care
- **Location Barriers**: Patients often struggle to find nearby healthcare providers and get directions to medical facilities
- **Information Gap**: Limited access to reliable medical information and guidance outside of formal consultations

## 💡 Our Solution

MediBridge addresses these challenges by providing a comprehensive digital healthcare platform that connects patients and doctors through modern technology.

### Key Benefits
- **Unified Healthcare Hub**: Single platform for managing all healthcare needs - appointments, prescriptions, communication, and medical records
- **Seamless Digital Experience**: Modern, intuitive web interface accessible from any device with secure Google authentication
- **Instant Medical Support**: AI-powered chatbot provides 24/7 medical guidance and answers to common health questions
- **Location-Aware Services**: Integrated geolocation and mapping services help patients find and navigate to healthcare providers
- **Real-time Communication**: Direct communication channels between patients and doctors for better care coordination

## 🎯 Target Audience

### Primary Users
- **Patients**: Individuals seeking convenient, digital-first healthcare management
- **Healthcare Providers**: Doctors and medical professionals looking to streamline patient management
- **Tech-Savvy Users**: People comfortable with modern web applications and digital healthcare solutions
- **Urban Population**: City dwellers who value efficient, location-aware services

### Use Cases
- **Busy Professionals**: Managing healthcare alongside demanding work schedules
- **Chronic Care Patients**: Needing regular monitoring and prescription management
- **Digital Natives**: Younger demographics expecting modern, app-like experiences
- **Healthcare Seekers**: Anyone looking for accessible medical information and services

## 🚀 Core Features

### 🔐 Secure Authentication
- **Google OAuth Integration**: One-click login with Google accounts
- **Session Management**: Persistent, secure user sessions
- **Role-Based Access**: Separate interfaces for patients and healthcare providers

### 👨‍⚕️ Dynamic Patient Dashboard
- **Personalized Welcome**: Session-based user greetings and customized experience
- **Appointment Overview**: View upcoming appointments with doctor details and locations
- **Prescription Tracking**: Digital prescription management and history
- **AI Health Assistant**: 24/7 chatbot for medical questions and guidance
- **Location Services**: Find nearby doctors and get turn-by-turn directions

### 🏥 Doctor Management Interface
- **Patient Portfolio**: Comprehensive patient list with filtering capabilities
- **Analytics Dashboard**: Statistics on appointments, patient volume, and practice metrics
- **Appointment Scheduling**: Efficient appointment management system
- **Prescription Tools**: Digital prescription creation and management
- **Quick Actions**: Streamlined workflow for common medical tasks

### 🤖 AI-Powered Medical Assistant
- **Intelligent Chatbot**: AI-driven responses to medical queries
- **Symptom Guidance**: Basic symptom assessment and recommendations
- **Health Information**: Access to reliable medical information and resources
- **24/7 Availability**: Round-the-clock medical guidance and support

### 📍 Location & Navigation Services
- **Geolocation Integration**: Automatic user location detection
- **Google Maps Integration**: Seamless directions to healthcare providers
- **Provider Discovery**: Find nearby doctors and medical facilities
- **Distance Calculation**: Real-time distance and travel time estimates

## 🛠️ Technology Stack

### Frontend
- **Next.js 14**: Modern React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling framework
- **NextAuth.js**: Secure authentication with Google OAuth

### Backend
- **Next.js API Routes**: Server-side API endpoints
- **Prisma ORM**: Database management and queries
- **PostgreSQL**: Robust relational database
- **Session Management**: Secure user session handling

### External Services
- **Google OAuth**: User authentication
- **Google Maps API**: Location and navigation services
- **Geolocation API**: Browser-based location detection
- **AI Chat Services**: Intelligent medical assistance

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Cloud Console account

### Installation

1. **Clone Repository**
   ```bash
   git clone https://github.com/atulraj2912/MediBridge.git
   cd MediBridge
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create `.env.local`:
   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   
   DATABASE_URL=your-database-url
   ```

4. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to access the application.

## 📱 User Experience

### For Patients
1. **Sign In**: Quick Google OAuth login
2. **Dashboard**: Personalized health management hub
3. **Find Care**: Discover nearby healthcare providers
4. **Get Directions**: Navigate to appointments with integrated maps
5. **Ask Questions**: Use AI chatbot for instant medical guidance
6. **Manage Health**: Track appointments and prescriptions

### For Healthcare Providers
1. **Professional Login**: Secure access to provider dashboard
2. **Manage Patients**: Comprehensive patient management tools
3. **Schedule Appointments**: Efficient appointment booking system
4. **Issue Prescriptions**: Digital prescription management
5. **View Analytics**: Practice statistics and insights

## 🔧 Development

### Project Structure
```
src/
├── app/
│   ├── (dashboard)/          # Protected dashboard routes
│   ├── api/                  # Backend API endpoints
│   └── login/               # Authentication pages
├── components/              # Reusable UI components
├── lib/                    # Utility functions
└── types/                  # TypeScript definitions
```

### Available Scripts
```bash
npm run dev        # Development server
npm run build      # Production build
npm run start      # Production server
npm run lint       # Code linting
```

## 🌟 Current Status

### ✅ Completed Features
- [x] Google OAuth authentication
- [x] Dynamic patient dashboard
- [x] Dynamic doctor dashboard  
- [x] AI medical chatbot integration
- [x] Location services & mapping
- [x] Session management
- [x] API infrastructure

### 🔄 In Development
- [ ] Complete database integration
- [ ] Advanced appointment booking
- [ ] Payment processing
- [ ] Mobile responsiveness enhancements

### 🎯 Roadmap
- [ ] Telemedicine video calls
- [ ] Mobile application
- [ ] Advanced AI diagnostics
- [ ] Multi-language support
- [ ] Healthcare provider network expansion

## 🤝 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE.md) for details.

## 🔗 Links

- **Repository**: [GitHub](https://github.com/atulraj2912/MediBridge)
- **Live Demo**: [MediBridge Platform](https://veil-app.vercel.app/)
- **Issues**: [GitHub Issues](https://github.com/atulraj2912/MediBridge/issues)

## 📞 Support

**Maintainer**: [@atulraj2912](https://github.com/atulraj2912)  
**Email**: atulraj2912@gmail.com

---

**Building the future of digital healthcare - one patient at a time** 🏥✨

- `Fully Anonymous Patient-Doctor Interactions`: Through the use of blockchain, patients can interact with healthcare providers without revealing their identities. This ensures privacy, reducing the risks of data breaches and identity theft while maintaining the integrity of medical consultations.

- `Immutable Medical Records`: All patient records are stored on the blockchain, ensuring they are immutable, transparent, and tamper-proof. This guarantees that patient history, diagnoses, and treatment plans are always up-to-date and accessible to both patients and doctors, wherever they may be.

- `Tokenized Transactions`: We introduce a tokenized economy within the healthcare system, allowing patients to pay for services in cryptocurrency or tokens, reducing transaction fees and streamlining payments. This also opens up the possibility of faster cross-border payments and enhances the overall efficiency of financial transactions.

- `Automated Processes with Machine Learning`: By integrating machine learning models, our system automates various tasks such as appointment scheduling, patient record management, and treatment recommendations. This reduces administrative overhead for doctors, allowing them to focus more on patient care while providing an enhanced experience to patients through personalized recommendations and streamlined workflows.

- `Enhanced Accessibility`: Blockchain-based solutions ensure that healthcare services can be delivered securely to patients across geographic boundaries. By removing intermediaries and centralizing records, we can increase the accessibility of care, even in remote or underserved regions.

In essence, our platform is a holistic solution that not only addresses the key pain points in traditional healthcare systems but also creates an efficient, scalable, and secure ecosystem for patient care, while also providing a seamless user experience powered by blockchain and ML technologies.

## Target Audience
- **High-Profile patients** who wish to keep their medical history and record secret so that it does not get leaked to the outside world, also wishes to keep their identity anonymous from the doctors.
- **Tech-savvy patients** who prioritize privacy and control over their personal medical data.
- **Doctors** seeking a transparent and secure method for managing their practices and interacting with patients.
- **Web3 enthusiasts** interested in decentralized applications (dApps) and healthcare innovations.
- **Healthcare providers** in regions lacking efficient, secure, or transparent healthcare systems.
- **Anyone in genral** who wishes to keep their identity and profile secret from their healthcare providers due to personal reasons or termianl illnesses.


## Why Blockchain?
- **Privacy and Anonymity**: Blockchain enables **decentralized identity (DID)**, ensuring that patients and doctors can register and interact anonymously, keeping personal data private and secure.
- **Immutable Records**: By storing prescriptions and medical data on the blockchain, we ensure that patient records are **immutable** and **transparent**, which enhances trust and accountability.
- **Tokenized Payments**: Payments between patients and doctors are made using **HTK tokens**, ensuring fast, secure, and trustless transactions. The tokenized system eliminates intermediaries, offering a lower-cost solution for both parties.

## Key Features

### 1. **Decentralized Identity Management**
Blockchain-based **decentralized identities** (DID) allow patients and doctors to securely register without compromising their privacy. This feature ensures that sensitive data is always under the user’s control and not stored on a centralized server.

### 2. **Appointment Booking and Payments**
Patients can easily book appointments with doctors through the app. Payments are made in **HTK tokens** (100 HTK = 1 ETH), providing a transparent and secure method for financial transactions within the healthcare ecosystem.

### 3. **Immutable Prescriptions**
Doctors can issue **immutable prescriptions** stored on the blockchain, preventing any tampering or fraud. This ensures that the prescriptions are secure, transparent, and can be accessed at any time by the patient or authorized medical professionals.

### 4. **AI-Driven Search**
The app integrates **AI-driven search** capabilities, allowing patients to find doctors based on their specific needs and health concerns through text-based queries. The **GenAI** integration helps patients gain insights into diseases and symptoms, improving the overall healthcare experience.

## 🛠️ Technology Stack

### **Frontend**
- **Framework**: Next.js 14 with App Router
- **Authentication**: NextAuth.js with Google OAuth provider
- **Styling**: Tailwind CSS with custom components
- **State Management**: React hooks (useState, useEffect, useSession)
- **UI Components**: Custom component library with shadcn/ui
- **Real-time Features**: Integrated chat functionality with AI assistance

### **Backend & APIs**
- **API Routes**: Next.js API routes for server-side logic
- **Database**: PostgreSQL with Prisma ORM
- **Session Management**: NextAuth.js session handling
- **External APIs**: 
  - Google Maps API for directions
  - Geolocation API for user positioning
  - AI services for chatbot functionality

### **Development & Deployment**
- **Version Control**: Git with GitHub repository
- **Package Manager**: npm with dependency management
- **Development Server**: Next.js development server
- **Environment**: Configurable environment variables

### **Security & Authentication**
- **OAuth 2.0**: Google OAuth integration
- **Session Security**: Secure session management with NextAuth.js
- **API Protection**: Protected routes with authentication middleware
- **Environment Security**: Secure handling of API keys and secrets

## 📁 Project Structure

```
MediBridge/
├── src/
│   ├── app/
│   │   ├── (auth)/                 # Authentication pages
│   │   ├── (dashboard)/            # Dynamic dashboard pages
│   │   │   └── dashboard/
│   │   │       ├── (patient)/      # Patient dashboard
│   │   │       └── doctor/         # Doctor dashboard
│   │   ├── api/                    # API routes
│   │   │   ├── auth/              # NextAuth.js configuration
│   │   │   ├── appointments/       # Appointment management
│   │   │   ├── prescriptions/      # Prescription APIs
│   │   │   └── patients/          # Patient data APIs
│   │   └── login/                  # Login page
│   ├── components/                 # Reusable components
│   │   ├── ui/                    # UI components
│   │   ├── chatbot.tsx            # AI chatbot component
│   │   └── shared/                # Shared components
│   ├── lib/                       # Utility functions
│   ├── hooks/                     # Custom React hooks
│   └── types/                     # TypeScript type definitions
├── prisma/                        # Database schema
├── public/                        # Static assets
├── .env.example                   # Environment variables template
├── next.config.mjs               # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
└── package.json                  # Project dependencies
```

## 🎯 Usage Guide

### For Patients
1. **Login**: Use Google OAuth to securely log into the platform
2. **Dashboard Access**: View personalized patient dashboard with:
   - Upcoming appointments with location details
   - Medical history and prescriptions
   - AI chatbot for medical queries
3. **Location Services**: 
   - Allow location access for nearby doctor recommendations
   - Get directions to your doctor's office
4. **AI Assistance**: Use the integrated chatbot for:
   - Symptom checking
   - General medical information
   - Appointment-related queries

### For Doctors
1. **Authentication**: Secure login with role-based access
2. **Patient Management**: 
   - View patient lists and medical histories
   - Manage appointments and schedules
3. **Prescription Management**: 
   - Create and manage digital prescriptions
   - View patient medication histories
4. **Analytics**: Access dashboard statistics and insights

## 🔧 Development

### Available Scripts
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Database operations
npx prisma generate    # Generate Prisma client
npx prisma db push     # Push schema changes
npx prisma studio      # Open Prisma Studio
```

### Adding New Features
1. **API Routes**: Add new endpoints in `src/app/api/`
2. **Components**: Create reusable components in `src/components/`
3. **Pages**: Add new pages following the App Router structure
4. **Database**: Update schema in `prisma/schema.prisma`

## 🔐 Security Features
- **Authentication**: Secure OAuth 2.0 with Google
- **Session Management**: Server-side session handling
- **API Protection**: Protected routes with authentication middleware
- **Data Validation**: Input validation and sanitization
- **Environment Security**: Secure handling of sensitive configuration


## 🚦 Getting Started

### Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** package manager
- **Git** for version control
- **Google Cloud Console** account for OAuth setup

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/atulraj2912/MediBridge.git
   cd MediBridge
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   # -----------------------------------------------------------------------------
   # App Configuration
   # -----------------------------------------------------------------------------
   NEXT_PUBLIC_APP_URL="http://localhost:3000"

   # -----------------------------------------------------------------------------
   # Authentication (NextAuth.js)
   # -----------------------------------------------------------------------------
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-nextauth-secret-key"

   # -----------------------------------------------------------------------------
   # Google OAuth
   # -----------------------------------------------------------------------------
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"

   # -----------------------------------------------------------------------------
   # Database
   # -----------------------------------------------------------------------------
   DATABASE_URL="your-database-connection-string"
   
   # -----------------------------------------------------------------------------
   # Optional: Additional APIs
   # -----------------------------------------------------------------------------
   GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
   ```

4. **Database Setup**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`

### Google OAuth Setup

1. **Create Google Cloud Project**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google+ API**
   - Navigate to APIs & Services > Library
   - Search for "Google+ API" and enable it

3. **Create OAuth Credentials**
   - Go to APIs & Services > Credentials
   - Click "Create Credentials" > "OAuth client ID"
   - Configure the OAuth consent screen
   - Set authorized redirect URIs to `http://localhost:3000/api/auth/callback/google`

4. **Update Environment Variables**
   - Copy the Client ID and Client Secret to your `.env.local` file

## 🚧 Current Development Status

### ✅ Completed Features
- [x] **Google OAuth Authentication** - Secure login system
- [x] **Dynamic Patient Dashboard** - Session-based personalized experience
- [x] **Dynamic Doctor Dashboard** - Role-based access and management
- [x] **AI Medical Chatbot** - Integrated medical assistance
- [x] **Location Services** - Geolocation and Google Maps directions
- [x] **API Infrastructure** - RESTful APIs for data management
- [x] **Session Management** - Persistent user authentication

### 🔄 In Progress
- [ ] **Database Integration** - Full database implementation with Prisma
- [ ] **Appointment Booking** - Complete booking system
- [ ] **Payment Processing** - Secure payment integration
- [ ] **Mobile Responsiveness** - Enhanced mobile experience

### 🎯 Future Roadmap
- [ ] **Telemedicine** - Video consultation features
- [ ] **Blockchain Integration** - Web3 and smart contract implementation
- [ ] **Advanced AI** - Enhanced medical AI capabilities
- [ ] **Multi-language Support** - Internationalization
- [ ] **Advanced Analytics** - Comprehensive reporting dashboard

## 🤝 Contributing

We welcome contributions to MediBridge! Here's how you can help:

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

### Contribution Guidelines
- Follow the existing code style and conventions
- Write clear, concise commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting





## 👥 Team

**Project Maintainer**: [@atulraj2912](https://github.com/atulraj2912)

## 📞 Support & Contact

For support, questions, or collaboration:
- **GitHub Issues**: [Create an issue](https://github.com/atulraj2912/MediBridge/issues)
- **Email**: atulraj2912@gmail.com
- **Project Repository**: https://github.com/atulraj2912/MediBridge

## 🙏 Acknowledgments

- **NextAuth.js** - For robust authentication solutions
- **Google Cloud Platform** - For OAuth and mapping services
- **Vercel** - For deployment and hosting
- **Tailwind CSS** - For modern UI styling
- **Prisma** - For database management
- **React & Next.js Community** - For excellent documentation and support

---

**Built with ❤️ for better healthcare accessibility and user experience**
