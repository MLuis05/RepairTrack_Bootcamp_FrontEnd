# RepairTrack Frontend

A modern React-based web application for managing vehicle repair orders. This application provides a comprehensive interface for mechanics and administrators to track, search, and manage repair orders in an automotive service environment.

## 🚀 Features

### 🔐 Authentication System
- Secure login with username/password authentication
- Session management with localStorage
- Protected routes with automatic redirection
- Role-based access control (MECHANIC, ADMIN roles)

### 🔍 Order Search & Management
- **Public Order Search**: Customers can search for repair orders by order code
- **Comprehensive Order Grid**: View all repair orders with filtering capabilities
- **Real-time Data**: Integration with REST API for live data
- **Order Details**: Detailed view of repair order information including:
  - Order code and status
  - Vehicle information (brand, model)
  - Creator and creation date
  - Repair descriptions and progress

### 🎛️ Advanced Filtering
- Filter by order ID
- Filter by vehicle brand and model
- Filter by creation date range
- Filter by order status
- Real-time filter application

### 📱 Responsive Design
- Mobile-first design approach
- Responsive navigation bars
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

## 🛠️ Technology Stack

### Frontend Framework
- **React 19.1.1** - Modern React with hooks and functional components
- **React Router DOM 7.8.0** - Client-side routing and navigation
- **Vite 7.1.2** - Fast build tool and development server

### HTTP Client & API Integration
- **Axios 1.11.0** - Promise-based HTTP client for API requests
- RESTful API integration with proper error handling
- Async/await pattern for clean asynchronous code

### Development Tools
- **ESLint** - Code linting and quality assurance
- **Prop Types** - Runtime type checking for React props
- **Hot Module Replacement (HMR)** - Fast development experience

### Styling
- **CSS3** with modern features
- CSS Grid and Flexbox layouts
- CSS custom properties (variables)
- Responsive design with media queries

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FilterPanel.jsx     # Advanced filtering interface
│   ├── Navbar.jsx          # Authenticated user navigation
│   ├── NewRepairOrderModal.jsx  # Modal for creating orders
│   ├── OrderDetail.jsx     # Detailed order view component
│   ├── OrderSearch.jsx     # Public order search interface
│   ├── PublicNavbar.jsx    # Public navigation (login/home)
│   └── RepairOrderGrid.jsx # Data grid for repair orders
├── pages/               # Main application pages
│   ├── EntryPage.jsx       # Public entry point for order search
│   ├── HomePage.jsx        # Main dashboard for authenticated users
│   └── LoginPage.jsx       # User authentication page
├── services/            # API service layer
│   ├── authService.js      # Authentication API calls
│   ├── orderService.js     # Repair order API calls
│   └── userService.js      # User management API calls
├── assets/              # Static assets (images, icons)
├── App.jsx              # Main application component
├── main.jsx            # Application entry point
└── *.css               # Component-specific stylesheets
```

## 🔧 Installation & Setup

### Prerequisites
- **Node.js** (version 16.0.0 or higher)
- **npm** or **yarn** package manager
- **Backend API** running on `http://localhost:8080`

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd RepairTrack_Bootcamp_FE
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open your browser and navigate to `http://localhost:5173`
   - The application will automatically reload when you make changes

### Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🌐 API Integration

The application integrates with a REST API backend with the following endpoints:

### Authentication Endpoints
```
POST /api/v1/users/login
```
**Request Body:**
```json
{
    "username": "admin",
    "password": "pass"
}
```
**Response:**
```json
{
    "idUser": 1,
    "name": "Julio Sanchez",
    "role": "MECHANIC",
    "pass": null,
    "userName": "admin"
}
```

### Repair Order Endpoints
```
GET /api/v1/repair-orders                    # Get all repair orders
GET /api/v1/repair-orders/code/{orderCode}   # Get specific order by code
POST /api/v1/repair-orders                   # Create new repair order
```

### User Endpoints
```
GET /api/v1/users/{userId}    # Get user by ID
POST /api/v1/users           # Create new user
```

## 🎨 User Interface

### Public Interface
- **Entry Page** (`/`): Clean, simple interface for customers to search repair orders
- **Order Search**: Real-time search with loading states and error handling

### Authenticated Interface
- **Login Page** (`/Login`): Secure authentication with form validation
- **Home Dashboard** (`/Home`): Comprehensive repair order management interface
  - Navigation bar with user profile and logout
  - Advanced filtering panel
  - Data grid with sortable columns
  - Create new order functionality

### Design Features
- **Loading States**: Spinner animations during API calls
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time validation with clear error feedback
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🔒 Authentication & Security

### Session Management
- **LocalStorage**: User session persistence across browser sessions
- **Automatic Logout**: Invalid sessions redirect to login page
- **Route Protection**: Private routes require authentication

### Security Features
- **Input Validation**: Client-side form validation
- **Error Handling**: Secure error messages without sensitive data exposure
- **Session Timeout**: Automatic session management

## 🚀 Deployment

### Production Build
```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deployment Options
- **Static Hosting**: Deploy to Netlify, Vercel, or GitHub Pages
- **Web Server**: Serve the `dist/` directory with any web server
- **CDN**: Deploy to AWS CloudFront, Azure CDN, or similar services

### Environment Configuration
- **API Base URL**: Configure backend API endpoint
- **Build Optimization**: Minification and code splitting included
- **Asset Optimization**: Automatic image and CSS optimization

## 🧪 Testing

### Development Testing
- **Hot Reload**: Instant feedback during development
- **Browser DevTools**: Full debugging capabilities
- **Network Monitoring**: API request/response inspection
- **Responsive Testing**: Built-in device simulation

### Production Testing
```bash
npm run build
npm run preview
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Commit your changes**: `git commit -m 'Add some feature'`
4. **Push to the branch**: `git push origin feature/your-feature`
5. **Open a Pull Request**

### Code Style Guidelines
- **ESLint**: Follow the established linting rules
- **Component Structure**: Use functional components with hooks
- **File Naming**: Use PascalCase for components, camelCase for utilities
- **CSS**: Follow BEM methodology for class naming

**Built with ❤️ using React + Vite**
