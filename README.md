# 🏥 BharathMedicare - Digital Healthcare Management System

A comprehensive, secure, and user-friendly healthcare management platform designed for the Indian healthcare ecosystem. BharathMedicare enables seamless management of medical records, doctor-patient interactions, and hospital operations with advanced security features.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![MongoDB](https://img.shields.io/badge/database-MongoDB-green.svg)

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [User Roles](#-user-roles)
- [Security Features](#-security-features)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [License](#-license)

## Prerequisites

Before running the application, ensure you have the following installed:
- Git (for repository cloning)
- Node.js & npm
- Python (v3.8 or higher)
- MongoDB
- Docker & Docker Compose (Optional, for containerized deployment)

## ✨ Features

### 🔐 Multi-Factor Authentication
- **Email/Password Login** - Traditional secure authentication
- **SMS OTP Login** - Phone-based verification via Twilio
- **RFID Card Access** - Quick hospital kiosk authentication
- **QR Code Scanning** - Instant patient/doctor verification

### 👥 Role-Based Access Control

#### **Patients**
- 📱 Digital Health Card with QR code
- 📄 Upload and manage medical records (PDF, images)
- 🔒 Encrypted document storage
- 👨‍⚕️ Grant/revoke doctor access to records
- 📅 Book appointments with doctors
- 🔗 Link RFID card for hospital access
- 📊 View medical history and statistics

#### **Doctors**
- 🏥 Professional Doctor ID Card
- 👤 View authorized patient records
- 📋 Manage appointment requests
- 🔍 Search patient medical history
- 📞 Access patient contact information
- 🎓 Display credentials and qualifications
- 🔗 Link RFID card for hospital access
- 🤖 **AI Clinical Decision Support System**
- 💊 AI-powered prescription generation
- 📄 Generate & save prescription PDFs
- 🔍 Medication safety checking
- 📊 Differential diagnosis suggestions

#### **Administrators**
- 👨‍💼 Verify and approve doctor registrations
- 📊 System-wide analytics and statistics
- 👥 User management (activate/deactivate)
- 🔐 RFID card management (link/update/remove)
- 📝 Audit logs and activity tracking
- 🗑️ User account deletion

### 🏥 Hospital Portal
- 📷 QR Code scanner for patient/doctor verification
- 💳 RFID card reader integration
- 📋 Quick access to patient records
- 👨‍⚕️ Doctor credential verification
- 🔒 Read-only secure access

### 🤖 AI Clinical Decision Support (CDS)
- **Ambient AI Assistant** - Non-intrusive clinical suggestions
- **Google Gemini AI Integration** - Latest AI model (gemini-2.0-flash)
- **Differential Diagnosis** - AI-powered diagnosis suggestions
- **Medication Safety** - Drug interaction checking
- **Treatment Plan Generation** - Comprehensive care plans
- **Prescription PDF Generation** - Professional medical documents
- **Context-Aware Triggers** - Smart activation based on workflow
- **Learning System** - Adapts to physician preferences

### 💊 Prescription Management
- **AI-Powered Generation** - Automatic prescription creation using Google Gemini AI
- **Professional PDF Format** - Medical-grade documents with ReportLab
- **AES-256 Encryption** - Secure storage in MongoDB (not filesystem)
- **Digital Signatures Ready** - Legitimate medical prescription format
- **Patient Record Integration** - Automatic saving to medical records
- **Medication Safety Checks** - Real-time drug interaction warnings
- **Auto-Redirect** - Seamless workflow after saving
- **Comprehensive Details** - Includes diagnosis, medications, dosage, instructions, follow-up
- **Doctor Information** - Includes doctor name, NMC UID, contact details
- **Patient Context** - Includes patient demographics, allergies, chronic conditions

### 🎨 User Experience
- 🌓 **Dark/Light Theme Toggle** - Eye-friendly interface with persistent theme preference
- 📱 **Fully Responsive Design** - Optimized for desktop, tablet, and mobile devices
- ♿ **Accessibility Compliant** - WCAG 2.1 standards with ARIA labels
- 🌐 **Multi-language Support** - English, Hindi, Telugu, Kannada, Tamil (Flask-Babel i18n)
- ⚡ **Fast and Intuitive Interface** - Vanilla JavaScript for optimal performance
- 🎯 **Clean, Professional UI** - Modern design with Font Awesome icons
- 📊 **Real-time Updates** - Live data synchronization
- 🔍 **Advanced Search and Filtering** - Quick access to patient records
- 📈 **Health Analytics Dashboard** - Visual health metrics and trends
- 💬 **Contact Form with Support** - Direct communication channel
- ❓ **FAQ and Help Center** - Comprehensive user guides
- 📄 **Privacy Policy & Terms of Service** - Legal compliance pages
- 🛠️ **Debug Tools** - Token debugging and clearing utilities for developers

## 🛠 Technology Stack

### Frontend
- **HTML5/CSS3** - Modern, semantic markup
- **JavaScript (ES6+)** - Vanilla JS for performance
- **Font Awesome** - Icon library
- **QRCode.js** - QR code generation
- **html5-qrcode** - QR code scanning
- **html2canvas** - Card image generation
- **Flask-Babel** - Internationalization (i18n) support

### Backend
- **Python 3.8+** - Core backend language
- **Flask 3.0.0** - Lightweight web framework
- **Flask-CORS 4.0.0** - Cross-origin resource sharing
- **Flask-Babel 4.0.0** - Multi-language support
- **PyJWT 2.8.0** - JSON Web Token authentication
- **Bcrypt 4.1.2** - Password hashing
- **Twilio 9.8.5** - SMS OTP service
- **Google Generative AI (Gemini 2.0 Flash)** - Advanced AI integration
- **ReportLab 4.0.7** - Professional PDF generation
- **Cryptography 41.0.7** - AES-256 encryption
- **Requests 2.31.0** - HTTP library
- **Gunicorn 21.2.0** - Production WSGI server

### Database
- **MongoDB 7.0** - NoSQL document database
- **PyMongo 4.10.1** - MongoDB driver with SRV support

### Security
- **JWT Tokens** - Stateless authentication
- **Bcrypt** - Password encryption with salt
- **CORS** - Cross-origin protection
- **AES-256 Encryption** - Military-grade file encryption
- **Input Validation** - XSS/SQL injection prevention
- **Session Management** - Secure token handling
- **HTTPS Ready** - SSL/TLS support

### DevOps & Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Nginx Alpine** - Lightweight web server
- **Git** - Version control
- **Vercel** - Frontend deployment

## 🐳 Docker Architecture

BharathMedicare uses a multi-container Docker setup for easy deployment:

### Container Services

1. **MongoDB Container** (`bharath_mongodb`)
   - Image: `mongo:7.0`
   - Port: `27017`
   - Credentials: `admin:password123`
   - Volume: Persistent data storage
   - Initialization: Auto-creates database with `init-mongo.js`

2. **Flask Backend Container** (`bharath_backend`)
   - Built from: `./backend/Dockerfile`
   - Port: `5000`
   - Environment: Development mode with hot reload
   - Dependencies: Auto-installed from `requirements.txt`
   - Volumes: Mounted for live code updates

3. **Nginx Frontend Container** (`bharath_nginx`)
   - Image: `nginx:alpine`
   - Port: `80`
   - Configuration: Custom `nginx.conf`
   - Serves: Static frontend files
   - Proxy: Routes API calls to backend

### Network Architecture
```
Internet → Nginx (Port 80) → Frontend (HTML/CSS/JS)
                           ↓
                    Backend API (Port 5000)
                           ↓
                    MongoDB (Port 27017)
```

### Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild containers
docker-compose up -d --build

# Access backend shell
docker exec -it bharath_backend bash

# Access MongoDB shell
docker exec -it bharath_mongodb mongosh -u admin -p password123

# View running containers
docker ps
```

## 🏗 System Architecture

```
BharathMedicare/
├── backend/
│   ├── app/
│   │   ├── __init__.py           # Flask app initialization with Babel i18n
│   │   ├── blueprints/           # API route modules
│   │   │   ├── __init__.py       # Blueprint initialization
│   │   │   ├── auth.py           # Authentication endpoints
│   │   │   ├── users.py          # User management
│   │   │   ├── patients.py       # Patient-specific operations
│   │   │   ├── records.py        # Medical records management
│   │   │   ├── access.py         # Access control & permissions
│   │   │   ├── appointments.py   # Appointment booking system
│   │   │   ├── doctors.py        # Doctor operations
│   │   │   ├── admin.py          # Admin functions & verification
│   │   │   ├── cds.py            # AI Clinical Decision Support
│   │   │   ├── stats.py          # System statistics
│   │   │   ├── analytics.py      # Advanced analytics
│   │   │   └── contact.py        # Contact form handling
│   │   ├── ai_cds/               # AI CDS System
│   │   │   ├── __init__.py       # CDS initialization
│   │   │   ├── engine.py         # CDS core orchestrator
│   │   │   ├── gemini_integration.py  # Google Gemini AI integration
│   │   │   ├── context_analyzer.py    # Patient context analysis
│   │   │   ├── knowledge_base.py      # Medical knowledge database
│   │   │   ├── drug_interactions.py   # Drug safety checker
│   │   │   └── learning.py       # Physician preference learning
│   │   ├── models/
│   │   │   ├── database.py       # MongoDB connection & queries
│   │   │   └── schemas.py        # Data models & validation
│   │   └── utils/
│   │       ├── encryption.py     # AES-256 file encryption
│   │       └── validators.py     # Input validation & sanitization
│   ├── config/
│   │   ├── __init__.py           # Config initialization
│   │   └── settings.py           # Application settings
│   ├── uploads/                  # Encrypted file storage
│   ├── logs/                     # Application logs
│   ├── tests/                    # Unit & integration tests
│   ├── venv/                     # Python virtual environment
│   ├── requirements.txt          # Python dependencies
│   ├── runtime.txt               # Python version specification
│   ├── Dockerfile                # Docker container configuration
│   ├── app.py                    # Application entry point
│   ├── run.py                    # Development server runner
│   ├── create_admin.py           # Admin account creation script
│   ├── add_indexes.py            # Database index creation
│   ├── add_sample_testimonials.py # Sample data generator
│   ├── test_cds.py               # CDS system tests
│   ├── test_db_connection.py     # Database connectivity test
│   ├── babel.cfg                 # Babel i18n configuration
│   └── .env                      # Environment variables
│
├── frontend/
│   ├── assets/
│   │   ├── css/
│   │   │   ├── theme.css         # Theme variables & dark mode
│   │   │   ├── dashboard.css     # Dashboard styles
│   │   │   ├── auth-pages.css    # Login/register styles
│   │   │   └── landing.css       # Homepage styles
│   │   └── images/               # Static images & team photos
│   ├── js/
│   │   ├── config.js             # API configuration
│   │   ├── api.js                # API helper functions
│   │   ├── auth.js               # Authentication logic
│   │   ├── auth-guard.js         # Route protection
│   │   ├── ui.js                 # UI utilities
│   │   ├── theme-toggle.js       # Theme management
│   │   ├── patient-dashboard.js  # Patient features
│   │   ├── doctor-dashboard.js   # Doctor features
│   │   ├── admin-dashboard.js    # Admin features
│   │   ├── hospital-portal.js    # Hospital kiosk
│   │   ├── cds-ambient.js        # AI CDS sidebar
│   │   └── hospital-doctor-view.js # Hospital doctor view
│   └── pages/
│       ├── index.html            # Landing page
│       ├── login.html            # Email login
│       ├── sms-login.html        # SMS OTP login
│       ├── register.html         # User registration
│       ├── patient-dashboard.html # Patient dashboard
│       ├── doctor-dashboard.html  # Doctor dashboard
│       ├── admin-dashboard.html   # Admin dashboard
│       ├── hospital-portal.html   # QR/RFID scanner
│       ├── hospital-patient-view.html # Hospital patient view
│       ├── hospital-doctor-view.html  # Hospital doctor view
│       ├── ai-clinical-assistant.html # AI CDS interface
│       ├── medical-records.html   # Medical records viewer
│       ├── health-analytics.html  # Health analytics dashboard
│       ├── team.html             # Team member profiles
│       ├── faq.html              # Frequently asked questions
│       ├── help-center.html      # Help & support center
│       ├── privacy-policy.html   # Privacy policy
│       ├── terms-of-service.html # Terms of service
│       ├── clear-token.html      # Token clearing utility
│       ├── debug-token.html      # Token debugging tool
│       ├── test-hospital-api.html # Hospital API testing
│       ├── test-auth.html        # Authentication testing
│       └── test-i18n.html        # i18n testing
│
├── scripts/
│   └── init-mongo.js             # MongoDB initialization script
│
├── logs/                         # Application logs directory
├── venv/                         # Virtual environment (root level)
├── docker-compose.yml            # Docker orchestration (MongoDB, Backend, Nginx)
├── nginx.conf                    # Nginx web server configuration
├── .gitignore                    # Git ignore rules
├── .env.example                  # Example environment variables
├── README.md                     # This file
├── CDS_README.md                 # AI CDS system documentation
└── verify_i18n_setup.py          # i18n setup verification script
```

## � IQuick Start

Get BharathMedicare running in 5 minutes with Docker:

```bash
# 1. Clone the repository
git clone https://github.com/Deepak-S18/BharathMedicare.git
cd BharathMedicare

# 2. Configure environment
cd backend
cp .env.example .env
# Edit .env with your API keys (Twilio, Gemini)

# 3. Start with Docker
cd ..
docker-compose up -d

# 4. Create admin account
docker exec -it bharath_backend python create_admin.py

# 5. Access the application
# Frontend: http://localhost
# Backend: http://localhost:5000
```

That's it! 🎉

## 📦 Installation

### Prerequisites
- **Python 3.8+** - Backend runtime
- **MongoDB 7.0+** - Database
- **Docker & Docker Compose** - Recommended for easy setup
- **Google Gemini API Key** - For AI CDS features ([Get it here](https://makersuite.google.com/app/apikey))
- **Twilio Account** - For SMS OTP (optional) ([Sign up](https://www.twilio.com/))
- **Git** - Version control

### Method 1: Docker Installation (Recommended)

1. **Clone the repository**
```bash
git clone https://github.com/Deepak-S18/BharathMedicare.git
cd BharathMedicare
```

2. **Configure environment variables**
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration (MongoDB URI, Twilio, Gemini API Key)
```

3. **Start with Docker Compose**
```bash
# From project root
docker-compose up -d
```

This will start:
- **MongoDB 7.0** on port 27017
- **Flask Backend** on port 5000
- **Nginx Frontend** on port 80

4. **Create admin account**
```bash
docker exec -it bharath_backend python create_admin.py
```

5. **Access the application**
- Frontend: http://localhost
- Backend API: http://localhost:5000
- MongoDB: mongodb://admin:password123@localhost:27017

### Method 2: Manual Installation

1. **Clone the repository**
```bash
git clone https://github.com/Deepak-S18/BharathMedicare.git
cd BharathMedicare
```

2. **Setup Backend**
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your settings
```

3. **Setup MongoDB**
```bash
# Install MongoDB locally or use MongoDB Atlas
# Update MONGO_URI in .env file
```

4. **Start Backend Server**
```bash
python run.py
# Server runs on http://localhost:5000
```

5. **Setup Frontend**
```bash
cd ../frontend

# Option 1: Use Python HTTP server
python -m http.server 8080

# Option 2: Use Node.js http-server
npx http-server -p 8080

# Frontend runs on http://localhost:8080
```

## 🌐 Internationalization (i18n)

BharathMedicare supports multiple languages using Flask-Babel:

### Supported Languages
- 🇬🇧 **English (en)** - Default language
- 🇮🇳 **Hindi (hi)** - हिंदी
- 🇮🇳 **Telugu (te)** - తెలుగు
- 🇮🇳 **Kannada (kn)** - ಕನ್ನಡ
- 🇮🇳 **Tamil (ta)** - தமிழ்

### How It Works
1. **Backend**: Flask-Babel automatically detects language from `Accept-Language` header
2. **Frontend**: JavaScript detects browser language and sends appropriate headers
3. **Fallback**: Defaults to English if requested language is not supported
4. **Translation Files**: Located in `backend/translations/` directory

### Adding New Languages
```bash
# Extract translatable strings
pybabel extract -F babel.cfg -o messages.pot .

# Initialize new language (e.g., Bengali)
pybabel init -i messages.pot -d translations -l bn

# Update existing translations
pybabel update -i messages.pot -d translations

# Compile translations
pybabel compile -d translations
```

### Testing i18n
Use the test page: `frontend/pages/test-i18n.html`

## ⚙️ Configuration

### Backend Environment Variables (.env)

```env
# Flask Configuration
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
DEBUG=True

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/bharathmedicare

# JWT Configuration
JWT_SECRET_KEY=your-jwt-secret-key
JWT_ACCESS_TOKEN_EXPIRES=3600

# Twilio SMS Configuration (for OTP)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# File Upload Configuration
MAX_FILE_SIZE=10485760  # 10MB in bytes
UPLOAD_FOLDER=uploads
ALLOWED_EXTENSIONS=pdf,jpg,jpeg,png

# CORS Configuration
CORS_ORIGINS=http://localhost:8080,http://127.0.0.1:8080

# Encryption
ENCRYPTION_KEY=your-32-byte-encryption-key

# Google Gemini AI Configuration (for CDS)
GEMINI_API_KEY=your-gemini-api-key-here

# i18n Configuration
BABEL_DEFAULT_LOCALE=en
BABEL_SUPPORTED_LOCALES=en,hi,te,kn,ta
```

**Get Gemini API Key**: Visit [Google AI Studio](https://makersuite.google.com/app/apikey) to get your free API key.

**Get Twilio Credentials**: Sign up at [Twilio](https://www.twilio.com/) for SMS OTP functionality.

### Frontend Configuration (js/config.js)

```javascript
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000' 
    : 'https://your-production-api.com';
```

## 🌍 Production Deployment

### Deployment Options

#### Option 1: Docker Deployment (Recommended)

**Prerequisites:**
- VPS or cloud server (AWS EC2, DigitalOcean Droplet, etc.)
- Docker and Docker Compose installed
- Domain name (optional but recommended)

**Steps:**
```bash
# 1. Clone repository on server
git clone https://github.com/Deepak-S18/BharathMedicare.git
cd BharathMedicare

# 2. Configure production environment
cd backend
cp .env.example .env
nano .env  # Edit with production values

# 3. Update docker-compose.yml for production
# - Change MongoDB credentials
# - Set FLASK_ENV=production
# - Configure proper volumes for data persistence

# 4. Start services
docker-compose up -d

# 5. Setup SSL with Let's Encrypt (optional)
# Install certbot and configure Nginx for HTTPS
```

#### Option 2: Heroku Deployment

**Backend (Heroku):**
```bash
# 1. Install Heroku CLI
# 2. Login to Heroku
heroku login

# 3. Create Heroku app
heroku create bharathmedicare-api

# 4. Add MongoDB addon
heroku addons:create mongolab:sandbox

# 5. Set environment variables
heroku config:set SECRET_KEY=your-secret-key
heroku config:set GEMINI_API_KEY=your-gemini-key
heroku config:set TWILIO_ACCOUNT_SID=your-twilio-sid
heroku config:set TWILIO_AUTH_TOKEN=your-twilio-token

# 6. Deploy
git push heroku main
```

**Frontend (Vercel):**
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy frontend
cd frontend
vercel --prod

# 3. Update API_BASE_URL in config.js to Heroku URL
```

#### Option 3: AWS Deployment

**Architecture:**
- **EC2** - Backend Flask application
- **RDS/DocumentDB** - MongoDB-compatible database
- **S3** - Static file storage (frontend, uploads)
- **CloudFront** - CDN for frontend
- **Route 53** - DNS management
- **Certificate Manager** - SSL certificates
- **Elastic Load Balancer** - Load balancing

**Steps:**
1. Launch EC2 instance (Ubuntu 22.04)
2. Install Docker and Docker Compose
3. Setup MongoDB on DocumentDB or EC2
4. Configure security groups (ports 80, 443, 5000, 27017)
5. Deploy using Docker Compose
6. Setup CloudFront for frontend
7. Configure Route 53 for domain
8. Enable SSL with Certificate Manager

#### Option 4: DigitalOcean Deployment

**Using DigitalOcean App Platform:**
```yaml
# app.yaml
name: bharathmedicare
services:
  - name: backend
    github:
      repo: Deepak-S18/BharathMedicare
      branch: main
      deploy_on_push: true
    source_dir: /backend
    run_command: gunicorn -w 4 -b 0.0.0.0:5000 run:app
    envs:
      - key: MONGO_URI
        value: ${db.DATABASE_URL}
      - key: SECRET_KEY
        value: ${SECRET_KEY}
    
  - name: frontend
    github:
      repo: Deepak-S18/BharathMedicare
      branch: main
    source_dir: /frontend
    static_sites:
      - name: web
        build_command: echo "No build needed"
        output_dir: /

databases:
  - name: mongodb
    engine: MONGODB
    version: "7"
```

### Production Checklist

**Security:**
- [ ] Change all default passwords
- [ ] Use strong SECRET_KEY and JWT_SECRET_KEY
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up rate limiting
- [ ] Enable CORS only for trusted domains
- [ ] Disable DEBUG mode
- [ ] Use environment variables for secrets
- [ ] Regular security updates
- [ ] Setup backup strategy

**Performance:**
- [ ] Enable Gunicorn with multiple workers
- [ ] Configure Nginx caching
- [ ] Setup CDN for static files
- [ ] Enable gzip compression
- [ ] Optimize database indexes
- [ ] Configure connection pooling
- [ ] Setup monitoring and alerts

**Reliability:**
- [ ] Setup automated backups
- [ ] Configure health checks
- [ ] Setup error tracking (Sentry)
- [ ] Configure log rotation
- [ ] Setup uptime monitoring
- [ ] Create disaster recovery plan
- [ ] Document deployment process

**Compliance:**
- [ ] Review privacy policy
- [ ] Ensure GDPR compliance (if applicable)
- [ ] Setup audit logging
- [ ] Configure data retention policies
- [ ] Implement user consent management
- [ ] Regular security audits

### Environment-Specific Configuration

**Development:**
```env
FLASK_ENV=development
DEBUG=True
MONGO_URI=mongodb://localhost:27017/bharathmedicare
CORS_ORIGINS=http://localhost:8080,http://127.0.0.1:8080
```

**Staging:**
```env
FLASK_ENV=staging
DEBUG=False
MONGO_URI=mongodb://staging-db:27017/bharathmedicare
CORS_ORIGINS=https://staging.bharathmedicare.com
```

**Production:**
```env
FLASK_ENV=production
DEBUG=False
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/bharathmedicare
CORS_ORIGINS=https://bharathmedicare.com,https://www.bharathmedicare.com
```

### Backup Strategy

**Database Backup:**
```bash
# Automated daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="mongodb://user:pass@host:27017/bharathmedicare" \
  --out="/backups/mongodb_$DATE"

# Keep only last 30 days of backups
find /backups -type d -mtime +30 -exec rm -rf {} \;
```

**File Backup:**
```bash
# Backup encrypted uploads
tar -czf uploads_backup_$DATE.tar.gz backend/uploads/
# Upload to S3 or cloud storage
aws s3 cp uploads_backup_$DATE.tar.gz s3://bharathmedicare-backups/
```

### Monitoring Setup

**Docker Health Checks:**
```yaml
# In docker-compose.yml
services:
  backend:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:5000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

**Uptime Monitoring:**
- Use services like UptimeRobot, Pingdom, or StatusCake
- Monitor `/api/health` endpoint
- Setup alerts for downtime
- Track response times

## 🚀 Usage

### Creating Admin Account

```bash
cd backend
python create_admin.py
```

Follow the prompts to create an admin account.

### User Registration Flow

1. **Patient Registration**
   - Visit `/pages/register.html`
   - Select "Patient" role
   - Fill in personal details
   - Complete profile with medical information
   - Link RFID card (optional)

2. **Doctor Registration**
   - Visit `/pages/register.html`
   - Select "Doctor" role
   - Provide NMC UID (7-digit)
   - Fill professional details
   - Wait for admin approval
   - Link RFID card after approval

### Login Methods

1. **Email/Password Login**
   - Visit `/pages/login.html`
   - Enter credentials
   - Access role-specific dashboard

2. **SMS OTP Login**
   - Visit `/pages/sms-login.html`
   - Enter phone number
   - Receive OTP via SMS
   - Enter OTP to login

3. **RFID Card Login**
   - Visit `/pages/hospital-portal.html`
   - Scan RFID card on reader
   - Automatic authentication

4. **QR Code Login**
   - Visit `/pages/hospital-portal.html`
   - Scan QR code from health card
   - Instant access to records

## 👥 User Roles

### Patient Features
- ✅ Complete health profile
- ✅ Upload medical records (encrypted)
- ✅ Generate digital health card with QR code
- ✅ Grant temporary access to doctors
- ✅ Book appointments
- ✅ View appointment history
- ✅ Download/print health card
- ✅ Link RFID card (one-time, admin can modify)

### Doctor Features
- ✅ Professional profile with credentials
- ✅ View authorized patient records
- ✅ Approve/reject appointment requests
- ✅ Search patients by ID or name
- ✅ Download patient records
- ✅ Generate doctor ID card
- ✅ Link RFID card (one-time, admin can modify)
- ✅ **AI Clinical Decision Support**
- ✅ AI-powered prescription generation
- ✅ Medication safety checking
- ✅ Generate & save prescription PDFs
- ✅ Differential diagnosis suggestions

### Admin Features
- ✅ Approve/reject doctor registrations
- ✅ View system statistics
- ✅ Manage all users (activate/deactivate/delete)
- ✅ Edit user RFID cards
- ✅ View audit logs
- ✅ Monitor system activity
- ✅ Generate reports

## 🤖 AI Clinical Decision Support System

### Overview
BharathMedicare includes a state-of-the-art AI Clinical Decision Support (CDS) system powered by Google Gemini AI, designed to assist doctors in making informed clinical decisions.

### Key Features

#### 1. **Ambient AI Assistant**
- Non-intrusive sidebar interface
- Context-aware suggestions
- Real-time analysis
- No workflow interruption

#### 2. **AI-Powered Diagnosis**
- Differential diagnosis suggestions
- Confidence scoring
- Evidence-based recommendations
- Patient context integration

#### 3. **Medication Safety**
- Drug-drug interaction checking
- Allergy cross-sensitivity alerts
- Contraindication warnings
- Dosage recommendations

#### 4. **Treatment Plan Generation**
- Comprehensive prescription creation
- Care plan instructions
- Follow-up recommendations
- Required tests/scans suggestions

#### 5. **Prescription PDF Generation**
- Professional medical-grade PDFs
- AES-256 encrypted storage
- Automatic saving to patient records
- Digital signature ready
- Legitimate medical format

### How to Use AI CDS

1. **Access AI Assistant**
   - Login as doctor
   - Navigate to Doctor Dashboard
   - Click "AI Clinical Assistant" in sidebar
   - Click "Launch AI Assistant"

2. **Select Patient**
   - Choose patient from dropdown
   - AI analyzes patient context automatically
   - View patient history and risk factors

3. **Enter Clinical Information**
   - Type symptoms in symptoms field
   - AI provides differential diagnosis
   - Enter vital signs
   - Focus on diagnosis field for suggestions

4. **Generate Treatment Plan**
   - Click "Generate Plan" button
   - AI creates comprehensive prescription
   - Review and edit as needed
   - Medications auto-populated

5. **Check Medication Safety**
   - Click "Check Safety" button
   - AI analyzes drug interactions
   - View warnings and recommendations
   - Adjust medications if needed

6. **Save Prescription**
   - Click "Save to Records" button
   - Professional PDF generated
   - Encrypted and saved to patient records
   - Auto-redirect to dashboard

### AI CDS Architecture

```
Patient Context → AI Analysis → Suggestions
     ↓                ↓              ↓
 Demographics    Gemini AI      Diagnosis
 Medical History  Knowledge     Medications
 Current Meds     Base          Safety Checks
 Allergies        Learning      Care Plans
```

### Supported Features

| Feature | Description | Status |
|---------|-------------|--------|
| Differential Diagnosis | AI-powered diagnosis suggestions | ✅ Active |
| Medication Safety | Drug interaction checking | ✅ Active |
| Treatment Plans | Comprehensive care plans | ✅ Active |
| Prescription PDFs | Professional PDF generation | ✅ Active |
| Learning System | Adapts to physician preferences | ✅ Active |
| Context Analysis | Patient history integration | ✅ Active |

### AI Models Used

- **Google Gemini 2.0 Flash** - Latest AI model for medical queries
- **Knowledge Base** - Curated medical knowledge
- **Drug Database** - Comprehensive medication information
- **Learning System** - Physician preference tracking

## ⚡ Performance & Scalability

### Performance Optimizations

**Frontend**
- Vanilla JavaScript (no heavy frameworks) for fast load times
- Lazy loading of images and resources
- Minified CSS and JavaScript in production
- Browser caching with proper cache headers
- Responsive images with appropriate sizes
- Debounced input handlers (1.5s delay for AI CDS)

**Backend**
- Efficient MongoDB queries with proper indexing
- Connection pooling for database connections
- Caching of frequently accessed data
- Async operations where applicable
- Optimized file encryption/decryption
- Gunicorn WSGI server for production

**Database**
- Indexed fields for fast queries (user_id, email, phone, rfid_id)
- Document-based storage for flexible schemas
- GridFS for large file storage
- Aggregation pipelines for analytics
- Proper query optimization

### Scalability Considerations

**Horizontal Scaling**
- Stateless backend (JWT tokens) allows multiple instances
- Load balancer can distribute traffic across backend servers
- MongoDB supports sharding for large datasets
- Nginx can serve as reverse proxy and load balancer

**Vertical Scaling**
- Increase container resources in docker-compose.yml
- Optimize MongoDB memory usage
- Tune Gunicorn worker processes
- Increase file upload limits as needed

**Recommended Production Setup**
```
Load Balancer (Nginx)
    ↓
Multiple Backend Instances (Flask + Gunicorn)
    ↓
MongoDB Replica Set (Primary + Secondaries)
    ↓
Backup Storage (S3/Cloud Storage)
```

### Performance Metrics

| Operation | Target Time | Actual |
|-----------|-------------|--------|
| User Login | < 500ms | ~300ms |
| File Upload (5MB) | < 3s | ~2s |
| Record Retrieval | < 200ms | ~150ms |
| AI CDS Analysis | < 2s | ~1.5s |
| PDF Generation | < 1s | ~800ms |
| QR Code Scan | < 100ms | ~50ms |

### Monitoring & Logging

**Application Logs**
- Located in `backend/logs/` directory
- Rotating log files to prevent disk space issues
- Different log levels (DEBUG, INFO, WARNING, ERROR)
- Structured logging for easy parsing

**Health Checks**
- `/api/health` endpoint for monitoring
- Docker health checks configured
- Database connection monitoring
- API response time tracking

**Recommended Monitoring Tools**
- **Prometheus** - Metrics collection
- **Grafana** - Visualization dashboards
- **ELK Stack** - Log aggregation and analysis
- **Sentry** - Error tracking and reporting
- **New Relic/DataDog** - APM (Application Performance Monitoring)

## 🔒 Security Features

### Authentication & Authorization
- **JWT Tokens** - Secure, stateless authentication
- **Password Hashing** - Bcrypt with salt
- **Role-Based Access Control** - Granular permissions
- **Session Management** - Automatic token expiration
- **Multi-Factor Authentication** - SMS OTP support

### Data Protection
- **File Encryption** - AES-256 encryption for medical records
- **Prescription Encryption** - All prescription PDFs encrypted
- **HTTPS Ready** - SSL/TLS support
- **Input Validation** - Prevent XSS and injection attacks
- **CORS Protection** - Controlled cross-origin access
- **Audit Logging** - Track all sensitive operations
- **Secure PDF Storage** - Encrypted in MongoDB, not filesystem

### RFID Security
- **One-Time Linking** - Users can link RFID once
- **Admin-Only Modification** - Only admins can change RFID
- **Unique Card IDs** - Prevent duplicate registrations
- **Secure Storage** - Encrypted RFID data in MongoDB
- **Validation** - RFID format validation and sanitization

### Privacy Compliance
- **Data Minimization** - Collect only necessary information
- **Access Control** - Patients control who sees their data
- **Audit Trail** - Complete activity logging
- **Right to Delete** - Users can request account deletion
- **GDPR Ready** - Privacy policy and terms of service
- **Consent Management** - Explicit user consent for data processing
- **Data Portability** - Export medical records in standard formats

### Additional Security Measures
- **Rate Limiting** - Prevent brute force attacks
- **SQL Injection Prevention** - Parameterized queries with PyMongo
- **XSS Protection** - Input sanitization and output encoding
- **CSRF Protection** - Token-based request validation
- **Secure Headers** - HTTP security headers configured
- **Environment Variables** - Sensitive data not in code
- **Secrets Management** - Proper handling of API keys and tokens
- **Regular Updates** - Dependencies kept up-to-date
- **Security Audits** - Regular code reviews and testing

## 📚 API Documentation

### API Overview

BharathMedicare provides a comprehensive RESTful API with 13 blueprint modules:

| Blueprint | Prefix | Description | Endpoints |
|-----------|--------|-------------|-----------|
| **auth** | `/api/auth` | Authentication & authorization | 6 |
| **users** | `/api/users` | User profile management | 5 |
| **patients** | `/api/patients` | Patient-specific operations | 4 |
| **doctors** | `/api/doctors` | Doctor-specific operations | 5 |
| **records** | `/api/records` | Medical records management | 6 |
| **access** | `/api/access` | Access control & permissions | 4 |
| **appointments** | `/api/appointments` | Appointment booking system | 5 |
| **admin** | `/api/admin` | Admin functions | 8 |
| **cds** | `/api/cds` | AI Clinical Decision Support | 6 |
| **stats** | `/api/stats` | System statistics | 3 |
| **analytics** | `/api/analytics` | Advanced analytics | 4 |
| **contact** | `/api/contact` | Contact form handling | 2 |
| **health** | `/api/health` | Health check endpoint | 1 |

**Total API Endpoints:** 59+

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "phone": "+919876543210",
  "role": "patient",
  "nmc_uid": "1234567" // Required for doctors
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Send OTP
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "phone": "+919876543210"
}
```

#### Verify OTP
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "phone": "+919876543210",
  "otp": "123456"
}
```

#### RFID Login
```http
POST /api/auth/rfid-login
Content-Type: application/json

{
  "rfid_id": "ABC123XYZ789"
}
```

### Medical Records Endpoints

#### Upload Record
```http
POST /api/records/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <medical_record.pdf>
description: "Blood test results"
```

#### Get My Records
```http
GET /api/records/my-records
Authorization: Bearer <token>
```

#### Download Record
```http
GET /api/records/:recordId/download
Authorization: Bearer <token>
```

### AI Clinical Decision Support Endpoints

#### Analyze Patient Context
```http
POST /api/cds/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "patient_id": "507f1f77bcf86cd799439011",
  "context": {
    "symptoms": ["chest pain", "shortness of breath"],
    "vitals": {
      "blood_pressure": "140/90",
      "heart_rate": "95"
    }
  },
  "trigger_type": "passive"
}
```

#### Check Medication Safety
```http
POST /api/cds/medication-safety
Authorization: Bearer <token>
Content-Type: application/json

{
  "patient_id": "507f1f77bcf86cd799439011",
  "medication": "Warfarin",
  "dose": "5mg"
}
```

#### Generate AI Treatment Plan
```http
POST /api/cds/ai-generate-treatment
Authorization: Bearer <token>
Content-Type: application/json

{
  "patient_id": "507f1f77bcf86cd799439011",
  "symptoms": "chest pain, shortness of breath",
  "diagnosis": "Acute Coronary Syndrome",
  "vitals": {
    "blood_pressure": "140/90",
    "heart_rate": "95",
    "temperature": "98.6",
    "spo2": "95"
  },
  "chronic_conditions": ["Hypertension", "Diabetes"],
  "allergies": ["Penicillin"],
  "current_medications": ["Metformin", "Lisinopril"]
}
```

#### Save Prescription as PDF
```http
POST /api/cds/save-prescription
Authorization: Bearer <token>
Content-Type: application/json

{
  "patient_id": "507f1f77bcf86cd799439011",
  "prescription": {
    "diagnosis": "Hypertension with Type 2 Diabetes",
    "medications": [
      "Metformin 500mg - 1 tablet twice daily with meals",
      "Lisinopril 10mg - 1 tablet once daily in the morning"
    ],
    "instructions": "Follow diabetic diet, monitor blood glucose regularly",
    "next_checkup": "Complete HbA1c test in 3 months"
  }
}
```

#### Record Physician Feedback
```http
POST /api/cds/feedback
Authorization: Bearer <token>
Content-Type: application/json

{
  "suggestion_type": "differential_diagnosis",
  "suggestion_content": "Acute Coronary Syndrome",
  "action": "accepted",
  "reason": "Matches clinical presentation"
}
```

### Admin Endpoints

#### Get Statistics
```http
GET /api/admin/stats
Authorization: Bearer <token>
```

#### Update User RFID
```http
PATCH /api/admin/users/:userId/rfid
Authorization: Bearer <token>
Content-Type: application/json

{
  "rfid_id": "NEW123RFID456"
}
```

#### Verify Doctor
```http
PATCH /api/admin/verify-doctor/:doctorId
Authorization: Bearer <token>
Content-Type: application/json

{
  "action": "approve" // or "reject"
}
```

### Contact Endpoints

#### Submit Contact Form
```http
POST /api/contact/submit
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Technical Support",
  "message": "Need help with login"
}
```

For complete API documentation, see [API_DOCS.md](API_DOCS.md)

## 🧪 Testing

### Automated Testing

#### Run Backend Tests
```bash
cd backend
# Activate virtual environment first
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate  # Windows

# Run all tests
pytest tests/

# Run with verbose output
pytest -v tests/

# Run specific test file
pytest tests/test_auth.py
```

#### Test Coverage
```bash
# Generate coverage report
pytest --cov=app tests/

# Generate HTML coverage report
pytest --cov=app --cov-report=html tests/
```

### Manual Testing

#### Test Scripts Available
- `backend/test_db_connection.py` - Test MongoDB connectivity
- `backend/test_cds.py` - Test AI CDS system
- `frontend/pages/test-auth.html` - Test authentication flows
- `frontend/pages/test-i18n.html` - Test internationalization
- `frontend/pages/test-hospital-api.html` - Test hospital portal APIs
- `frontend/pages/debug-token.html` - Debug JWT tokens
- `frontend/pages/clear-token.html` - Clear authentication tokens

#### Manual Testing Checklist

**Authentication & Authorization**
- [ ] User registration (Patient, Doctor, Admin)
- [ ] Email/Password login
- [ ] SMS OTP login (requires Twilio)
- [ ] RFID card login
- [ ] QR code login
- [ ] Token expiration and refresh
- [ ] Role-based access control

**Patient Features**
- [ ] Complete health profile
- [ ] Upload medical records (PDF, images)
- [ ] View encrypted records
- [ ] Generate digital health card
- [ ] Grant/revoke doctor access
- [ ] Book appointments
- [ ] Link RFID card

**Doctor Features**
- [ ] Doctor registration with NMC UID
- [ ] Admin approval workflow
- [ ] View authorized patient records
- [ ] Manage appointment requests
- [ ] AI Clinical Decision Support
- [ ] AI diagnosis suggestions
- [ ] Medication safety checking
- [ ] AI prescription generation
- [ ] Save prescription as encrypted PDF
- [ ] Link RFID card

**Admin Features**
- [ ] Approve/reject doctor registrations
- [ ] View system statistics
- [ ] Manage user accounts
- [ ] Update user RFID cards
- [ ] Activate/deactivate users
- [ ] Delete user accounts
- [ ] View audit logs

**Hospital Portal**
- [ ] QR code scanning
- [ ] RFID card scanning
- [ ] Patient record lookup
- [ ] Doctor credential verification
- [ ] Read-only access enforcement

**UI/UX Features**
- [ ] Dark/Light theme toggle
- [ ] Theme persistence
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Multi-language support (5 languages)
- [ ] Accessibility compliance
- [ ] Contact form submission
- [ ] FAQ and Help Center
- [ ] Health analytics dashboard

**Security Features**
- [ ] File encryption (AES-256)
- [ ] Prescription PDF encryption
- [ ] Password hashing (Bcrypt)
- [ ] JWT token security
- [ ] CORS protection
- [ ] Input validation
- [ ] XSS prevention

**AI CDS System**
- [ ] Patient context analysis
- [ ] Differential diagnosis suggestions
- [ ] Medication safety checks
- [ ] Drug-drug interaction warnings
- [ ] Allergy cross-sensitivity alerts
- [ ] Treatment plan generation
- [ ] Prescription PDF generation
- [ ] Physician feedback learning

### Performance Testing
```bash
# Test API response times
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:5000/api/health

# Load testing with Apache Bench
ab -n 1000 -c 10 http://localhost:5000/api/health
```

## 🔧 Troubleshooting

### Common Issues and Solutions

#### MongoDB Connection Issues
```bash
# Check if MongoDB is running
docker ps | grep mongodb

# View MongoDB logs
docker logs bharath_mongodb

# Test connection
python backend/test_db_connection.py
```

#### Backend Not Starting
```bash
# Check backend logs
docker logs bharath_backend

# Verify environment variables
cat backend/.env

# Check Python dependencies
docker exec -it bharath_backend pip list
```

#### Frontend Not Loading
```bash
# Check Nginx logs
docker logs bharath_nginx

# Verify Nginx configuration
docker exec -it bharath_nginx nginx -t

# Check if backend is accessible
curl http://localhost:5000/api/health
```

#### CORS Errors
- Ensure `CORS_ORIGINS` in `.env` includes your frontend URL
- Check browser console for specific CORS error messages
- Verify backend is running and accessible

#### SMS OTP Not Working
- Verify Twilio credentials in `.env`
- Check Twilio account balance
- Ensure phone number is in E.164 format (+919876543210)
- Check backend logs for Twilio API errors

#### AI CDS Not Working
- Verify `GEMINI_API_KEY` is set in `.env`
- Check Google AI Studio for API key validity
- Ensure API key has proper permissions
- Check backend logs for Gemini API errors

#### File Upload Failing
- Check `MAX_FILE_SIZE` setting (default 10MB)
- Verify `uploads/` directory exists and is writable
- Check file extension is in `ALLOWED_EXTENSIONS`
- Ensure encryption key is properly set

#### Docker Issues
```bash
# Remove all containers and volumes
docker-compose down -v

# Rebuild from scratch
docker-compose up -d --build

# Check disk space
docker system df

# Clean up unused resources
docker system prune -a
```

### Debug Mode

Enable debug mode for detailed error messages:

```env
# In backend/.env
FLASK_ENV=development
DEBUG=True
```

### Getting Help

If you encounter issues:
1. Check the [FAQ page](https://bharath-medicare.vercel.app/pages/faq.html)
2. Review [Help Center](https://bharath-medicare.vercel.app/pages/help-center.html)
3. Search [existing issues](https://github.com/Deepak-S18/BharathMedicare/issues)
4. Open a [new issue](https://github.com/Deepak-S18/BharathMedicare/issues/new) with:
   - Detailed description
   - Steps to reproduce
   - Error messages/logs
   - Environment details (OS, Python version, Docker version)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Coding Standards
- **Python**: Follow PEP 8 style guide
- **JavaScript**: Use ESLint with ES6+ standards
- **HTML/CSS**: Semantic markup and BEM methodology
- **Commit Messages**: Use conventional commits format
- **Documentation**: Update README and inline comments
- **Testing**: Add unit tests for new features
- **Security**: Follow OWASP security guidelines
- **Code Review**: All PRs require review before merge

### Development Guidelines
- Keep functions small and focused
- Use meaningful variable and function names
- Add docstrings to all Python functions
- Comment complex logic
- Avoid code duplication (DRY principle)
- Handle errors gracefully
- Log important events
- Validate all user inputs
- Use environment variables for configuration
- Never commit sensitive data

### Pull Request Process
1. Update documentation if needed
2. Add tests for new functionality
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Request review from maintainers
6. Address review comments
7. Squash commits before merge

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Development Team

Meet the passionate minds behind BharathMedicare:

<div align="center">

| ![Deepak S](frontend/assets/images/DEEPAK.jpg) | ![Vishal Bharadwaj](frontend/assets/images/VISHAL.JPG) | ![Deeksha N](frontend/assets/images/DEEKSHA.jpg) | ![Harshitha M](frontend/assets/images/HARSHITHA.jpg) |
|:---:|:---:|:---:|:---:|
| **Deepak S** | **Vishal Bharadwaj** | **Deeksha N** | **Harshitha M** |
| 1EP22IC016 | 1EP22IC060 | 1EP22IC015 | 1EP22IC022 |
| [📧](mailto:seervid144@gmail.com) [📞](tel:+919880518013) | [📧](mailto:vishalbharadwaj.rk@gmail.com) [📞](tel:+918792976392) | [📧](mailto:deeksha.n.gowda1912@gmail.com) [📞](tel:+918867564478) | [📧](mailto:harshiharshu0801@gmail.com) [📞](tel:+918618996614) |

</div>

### Team Contributions
- **Backend Development** - Flask API, MongoDB integration, authentication system
- **Frontend Development** - Responsive UI, dashboard interfaces, theme system
- **AI Integration** - Google Gemini AI CDS system, prescription generation
- **Security Implementation** - Encryption, JWT authentication, access control
- **DevOps** - Docker containerization, deployment configuration

Visit our [Team Page](https://bharath-medicare.vercel.app/pages/team.html) to learn more about us!

## 🙏 Acknowledgments

### Technologies & Services
- **Google Gemini AI** - Advanced AI capabilities for clinical decision support
- **National Medical Council of India** - NMC UID standards and guidelines
- **Twilio** - Reliable SMS OTP services
- **MongoDB** - Robust NoSQL database solution
- **Flask** - Lightweight and powerful web framework
- **Docker** - Containerization platform
- **Vercel** - Frontend hosting and deployment
- **Font Awesome** - Beautiful icon library
- **QRCode.js** - QR code generation
- **html5-qrcode** - QR code scanning
- **ReportLab** - Professional PDF generation

### Open Source Community
- All contributors and testers
- Flask and Python community
- MongoDB community
- Docker community
- Healthcare IT professionals who provided feedback

### Special Thanks
- Our mentors and advisors
- Beta testers and early adopters
- Healthcare professionals who validated our features
- The open-source community for amazing tools and libraries

### Educational Institution
- **PES University** - For providing the platform and resources for this project

## 📞 Support & Contact

### Get Help
- 📧 **Email:** bharathmedicare2025@gmail.com
- 📱 **Phone:** +91 9880518013
- 🐛 **Bug Reports:** [Open an issue](https://github.com/Deepak-S18/BharathMedicare/issues)
- 💡 **Feature Requests:** [Submit a request](https://github.com/Deepak-S18/BharathMedicare/issues/new)
- 📖 **Documentation:** [Wiki](https://github.com/Deepak-S18/BharathMedicare/wiki)

### Social Media
- 🌐 **Website:** [bharath-medicare.vercel.app](https://bharath-medicare.vercel.app)
- 👥 **Team:** [Meet Our Team](https://bharath-medicare.vercel.app/pages/team.html)

### Response Time
- Critical Issues: Within 24 hours
- General Queries: Within 48 hours
- Feature Requests: Within 1 week

## ❓ Frequently Asked Questions

### General Questions

**Q: Is BharathMedicare free to use?**  
A: Yes, BharathMedicare is open-source and free to use under the MIT License.

**Q: Can I use this for my hospital/clinic?**  
A: Absolutely! You can deploy and customize it for your healthcare facility.

**Q: Is the AI CDS system accurate?**  
A: The AI provides suggestions based on medical knowledge, but all decisions should be made by qualified healthcare professionals. It's a support tool, not a replacement for clinical judgment.

**Q: What about data privacy and HIPAA compliance?**  
A: The system uses AES-256 encryption and follows security best practices. For HIPAA compliance, additional configurations and hosting requirements may be needed.

### Technical Questions

**Q: Do I need all the API keys to run the system?**  
A: No. The system works without Twilio (no SMS OTP) and without Gemini API (no AI CDS). Only MongoDB is required.

**Q: Can I use a different database?**  
A: The system is designed for MongoDB. Migrating to another database would require significant code changes.

**Q: How do I backup my data?**  
A: Use MongoDB's backup tools: `mongodump` for backups and `mongorestore` for restoration.

**Q: Can I deploy this on shared hosting?**  
A: Shared hosting typically doesn't support Python/Flask. Use VPS, cloud platforms (AWS, DigitalOcean), or PaaS (Heroku).

**Q: How do I update to the latest version?**  
A: Pull the latest code from GitHub, rebuild Docker containers, and run database migrations if any.

### Feature Questions

**Q: Can patients see who accessed their records?**  
A: Yes, audit logging tracks all record access. This feature can be extended to show patients.

**Q: Can I add more languages?**  
A: Yes! Follow the i18n section to add new language translations using Flask-Babel.

**Q: Does it support telemedicine?**  
A: Not yet. Video consultation is planned for Version 2.0.

**Q: Can I integrate with existing hospital systems?**  
A: Yes, the RESTful API allows integration with other systems. Custom adapters may be needed.

### Security Questions

**Q: How secure is the file encryption?**  
A: We use AES-256 encryption, which is military-grade and considered unbreakable with current technology.

**Q: What happens if I lose my encryption key?**  
A: Encrypted files cannot be recovered without the key. Always backup your encryption key securely.

**Q: Is two-factor authentication supported?**  
A: Yes, SMS OTP provides 2FA. Additional methods (TOTP, email) can be added.

**Q: How are passwords stored?**  
A: Passwords are hashed using Bcrypt with salt, making them irreversible.

For more questions, visit our [FAQ page](https://bharath-medicare.vercel.app/pages/faq.html) or [Help Center](https://bharath-medicare.vercel.app/pages/help-center.html).

## 🗺️ Roadmap

### Version 2.0 (Planned)
- [ ] Mobile app (React Native/Flutter)
- [ ] Telemedicine video consultations
- [ ] Lab test integration with reports
- [ ] Insurance claim processing
- [ ] Multi-language support (Hindi, Tamil, Telugu, Kannada)
- [ ] Blockchain for record verification
- [ ] Pharmacy integration
- [ ] Health monitoring device integration (wearables)
- [ ] Emergency SOS features
- [ ] Family health management

### Version 1.1 (Current - Completed Features)
- [x] RFID card integration
- [x] Hospital portal with QR scanner
- [x] Dark/Light theme support
- [x] Admin RFID management
- [x] **AI-powered Clinical Decision Support (Google Gemini AI)**
- [x] **Ambient CDS with real-time medical knowledge**
- [x] **AI Prescription Generation with PDF export**
- [x] **Medication Safety Checking**
- [x] **Encrypted Prescription Storage**
- [x] Team page with member profiles
- [x] Responsive design for all devices
- [x] Multi-factor authentication (Email, SMS, RFID, QR)

### Version 1.2 (Next Release)
- [ ] Email notifications for appointments
- [ ] SMS appointment reminders
- [ ] Export medical records to PDF
- [x] Advanced search and filter options
- [x] Patient health analytics dashboard
- [ ] Doctor appointment calendar view
- [ ] Bulk prescription management
- [ ] Medical certificate generation
- [x] Contact form with email integration
- [x] FAQ and Help Center pages
- [x] Privacy Policy and Terms of Service

## 📊 Project Status

![GitHub last commit](https://img.shields.io/github/last-commit/Deepak-S18/BharathMedicare)
![GitHub issues](https://img.shields.io/github/issues/Deepak-S18/BharathMedicare)
![GitHub pull requests](https://img.shields.io/github/issues-pr/Deepak-S18/BharathMedicare)
![GitHub stars](https://img.shields.io/github/stars/Deepak-S18/BharathMedicare)
![GitHub forks](https://img.shields.io/github/forks/Deepak-S18/BharathMedicare)

**Current Version:** 1.1.0  
**Status:** Active Development  
**Last Updated:** December 2024

### Live Demo
🌐 **Website:** [https://bharath-medicare.vercel.app](https://bharath-medicare.vercel.app)

### Deployment
- **Frontend**: Deployed on Vercel
- **Backend**: Can be deployed on Heroku, AWS, DigitalOcean, or any Docker-compatible platform
- **Database**: MongoDB Atlas for production (cloud-hosted)
- **Docker**: Full containerized deployment ready with docker-compose

### Key Metrics
- ✅ **4 User Roles** - Patient, Doctor, Admin, Hospital Portal
- ✅ **4 Authentication Methods** - Email, SMS OTP, RFID, QR Code
- ✅ **AI-Powered CDS** - Google Gemini 2.0 Flash integration
- ✅ **13 API Blueprints** - Comprehensive backend architecture
- ✅ **20+ Frontend Pages** - Complete user experience
- ✅ **5 Languages Supported** - English, Hindi, Telugu, Kannada, Tamil
- ✅ **AES-256 Encryption** - Military-grade security
- ✅ **100% Responsive** - Works on all devices
- ✅ **Dark Mode** - Eye-friendly interface
- ✅ **Docker Ready** - Easy deployment with 3 containers

## 📋 Feature Comparison

| Feature | Patient | Doctor | Admin | Hospital Portal |
|---------|---------|--------|-------|-----------------|
| **Authentication** |
| Email/Password Login | ✅ | ✅ | ✅ | ✅ |
| SMS OTP Login | ✅ | ✅ | ✅ | ❌ |
| RFID Card Login | ✅ | ✅ | ❌ | ✅ |
| QR Code Login | ✅ | ✅ | ❌ | ✅ |
| **Profile Management** |
| View/Edit Profile | ✅ | ✅ | ✅ | ❌ |
| Digital Health Card | ✅ | ✅ | ❌ | ❌ |
| Link RFID Card | ✅ | ✅ | ❌ | ❌ |
| **Medical Records** |
| Upload Records | ✅ | ❌ | ❌ | ❌ |
| View Own Records | ✅ | ❌ | ❌ | ❌ |
| View Patient Records | ❌ | ✅ | ✅ | ✅ |
| Download Records | ✅ | ✅ | ✅ | ✅ |
| Grant/Revoke Access | ✅ | ❌ | ❌ | ❌ |
| **Appointments** |
| Book Appointments | ✅ | ❌ | ❌ | ❌ |
| Manage Appointments | ❌ | ✅ | ❌ | ❌ |
| View Appointment History | ✅ | ✅ | ❌ | ❌ |
| **AI Clinical Decision Support** |
| AI Diagnosis Suggestions | ❌ | ✅ | ❌ | ❌ |
| Medication Safety Check | ❌ | ✅ | ❌ | ❌ |
| AI Prescription Generation | ❌ | ✅ | ❌ | ❌ |
| Save Prescription PDF | ❌ | ✅ | ❌ | ❌ |
| **Administration** |
| Verify Doctors | ❌ | ❌ | ✅ | ❌ |
| Manage Users | ❌ | ❌ | ✅ | ❌ |
| Update RFID Cards | ❌ | ❌ | ✅ | ❌ |
| View System Stats | ❌ | ❌ | ✅ | ❌ |
| Delete Users | ❌ | ❌ | ✅ | ❌ |
| **Hospital Portal** |
| QR Code Scanner | ❌ | ❌ | ❌ | ✅ |
| RFID Card Reader | ❌ | ❌ | ❌ | ✅ |
| Quick Patient Lookup | ❌ | ❌ | ❌ | ✅ |
| Read-Only Access | ❌ | ❌ | ❌ | ✅ |

## 📖 Additional Resources

### Documentation
- **Main README** - This file (comprehensive overview)
- **CDS_README.md** - Detailed AI Clinical Decision Support documentation
- **API Documentation** - RESTful API endpoints and usage
- **FAQ Page** - [bharath-medicare.vercel.app/pages/faq.html](https://bharath-medicare.vercel.app/pages/faq.html)
- **Help Center** - [bharath-medicare.vercel.app/pages/help-center.html](https://bharath-medicare.vercel.app/pages/help-center.html)

### Video Tutorials (Coming Soon)
- System overview and features
- Installation and setup guide
- User role demonstrations
- AI CDS system walkthrough
- Admin panel tutorial
- API integration examples

### Related Projects
- **BharathMedicare Mobile App** (Planned) - React Native mobile application
- **BharathMedicare Analytics** (Planned) - Advanced analytics dashboard
- **BharathMedicare Telemedicine** (Planned) - Video consultation module

### Community
- **GitHub Repository** - [github.com/Deepak-S18/BharathMedicare](https://github.com/Deepak-S18/BharathMedicare)
- **Issue Tracker** - Report bugs and request features
- **Discussions** - Ask questions and share ideas
- **Wiki** - Community-contributed documentation

### Learning Resources
- **Flask Documentation** - [flask.palletsprojects.com](https://flask.palletsprojects.com/)
- **MongoDB Documentation** - [docs.mongodb.com](https://docs.mongodb.com/)
- **Docker Documentation** - [docs.docker.com](https://docs.docker.com/)
- **Google Gemini AI** - [ai.google.dev](https://ai.google.dev/)
- **Healthcare IT Standards** - HL7, FHIR, DICOM

## 🎯 Project Goals

### Mission
To provide a comprehensive, secure, and user-friendly healthcare management platform that empowers patients, assists healthcare providers, and streamlines hospital operations in the Indian healthcare ecosystem.

### Vision
To become the leading open-source healthcare management system in India, setting standards for digital health records, AI-assisted clinical decision support, and patient-centric care.

### Core Values
- **Patient Privacy** - Protecting sensitive health information
- **Clinical Excellence** - Supporting evidence-based medical practice
- **Accessibility** - Making healthcare technology available to all
- **Innovation** - Leveraging AI and modern technology
- **Open Source** - Contributing to the healthcare IT community
- **Security First** - Implementing robust security measures
- **User-Centric** - Designing for real-world healthcare workflows

## 📈 Project Statistics

### Code Metrics
- **Total Lines of Code**: ~15,000+
- **Python Files**: 30+
- **JavaScript Files**: 20+
- **HTML Pages**: 20+
- **CSS Files**: 10+
- **API Endpoints**: 59+
- **Database Collections**: 10+

### Features Count
- **User Roles**: 4 (Patient, Doctor, Admin, Hospital Portal)
- **Authentication Methods**: 4 (Email, SMS OTP, RFID, QR Code)
- **Languages Supported**: 5 (English, Hindi, Telugu, Kannada, Tamil)
- **AI Features**: 6 (Diagnosis, Medication Safety, Treatment Plans, etc.)
- **Security Features**: 10+ (Encryption, JWT, CORS, etc.)

### Development Timeline
- **Project Start**: October 2024
- **Version 1.0**: November 2024
- **Version 1.1** (Current): December 2024
- **Version 2.0** (Planned): Q2 2025

## 🏆 Awards & Recognition

*This section will be updated as the project receives recognition*

## 📜 Changelog

### Version 1.1.0 (December 2024)
- ✅ Added AI Clinical Decision Support with Google Gemini 2.0 Flash
- ✅ Implemented AI-powered prescription generation
- ✅ Added medication safety checking with drug interactions
- ✅ Implemented AES-256 encrypted prescription PDF storage
- ✅ Added multi-language support (5 languages)
- ✅ Created health analytics dashboard
- ✅ Added contact form with email integration
- ✅ Created FAQ and Help Center pages
- ✅ Added privacy policy and terms of service
- ✅ Implemented debug tools for developers
- ✅ Enhanced Docker deployment configuration
- ✅ Improved security with additional measures
- ✅ Updated comprehensive documentation

### Version 1.0.0 (November 2024)
- ✅ Initial release
- ✅ User authentication (Email, SMS OTP, RFID, QR Code)
- ✅ Role-based access control (Patient, Doctor, Admin)
- ✅ Medical records management with encryption
- ✅ Appointment booking system
- ✅ Hospital portal with QR/RFID scanner
- ✅ Digital health cards
- ✅ Admin dashboard with user management
- ✅ Dark/Light theme toggle
- ✅ Responsive design
- ✅ Docker containerization
- ✅ MongoDB integration
- ✅ RESTful API

## 🔐 Security Disclosure

If you discover a security vulnerability, please email us at **bharathmedicare2025@gmail.com** instead of using the issue tracker. We take security seriously and will respond promptly.

### Responsible Disclosure
1. Email details to bharathmedicare2025@gmail.com
2. Allow 48 hours for initial response
3. Do not publicly disclose until we've addressed the issue
4. We'll credit you in our security acknowledgments

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What This Means
- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Distribution allowed
- ✅ Private use allowed
- ⚠️ Liability and warranty not provided
- ⚠️ License and copyright notice required

---

<div align="center">

### Made with ❤️ for Indian Healthcare System

**BharathMedicare** - Empowering Healthcare Through Technology

[Website](https://bharath-medicare.vercel.app) • [GitHub](https://github.com/Deepak-S18/BharathMedicare) • [Report Bug](https://github.com/Deepak-S18/BharathMedicare/issues) • [Request Feature](https://github.com/Deepak-S18/BharathMedicare/issues/new)

⭐ Star us on GitHub if you find this project useful!

**© 2024 BharathMedicare Team. All rights reserved.**

</div>
