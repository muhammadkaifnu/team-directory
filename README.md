# Team Directory Application

A modern, full-stack employee directory application built with **ColdFusion** and **React** for managing and displaying team member information.

## 📋 Project Overview

This application demonstrates proficient full-stack development skills by combining:
- **Backend**: ColdFusion (Lucee) REST API with SQLite database
- **Frontend**: React with modern state management and responsive design
- **Best Practices**: Security (cfqueryparam), CORS handling, and clean code architecture

---

## 🏗️ Project Structure

```
team-directory/
├── api/                          # ColdFusion Backend
│   ├── Application.cfc           # Application configuration & datasource setup
│   ├── Employee.cfc              # REST API endpoint for employee data
│   ├── setup.sql                 # Database schema and seed data
│   └── teamdirectory.db          # SQLite database (auto-generated)
│
├── client/                       # React Frontend
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── EmployeeCard.jsx
│   │   │   ├── EmployeeCard.css
│   │   │   ├── SearchBar.jsx
│   │   │   ├── SearchBar.css
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── LoadingSpinner.css
│   │   │   ├── ErrorMessage.jsx
│   │   │   └── ErrorMessage.css
│   │   ├── App.jsx               # Main application component
│   │   ├── App.css               # Main application styles
│   │   ├── index.css             # Global styles
│   │   └── main.jsx              # Application entry point
│   ├── package.json              # Dependencies
│   └── vite.config.js            # Vite configuration
│
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites

Before running this application, ensure you have the following installed:

1. **CommandBox** (for ColdFusion server)
   - Download from: https://www.ortussolutions.com/products/commandbox
   - Installation: Follow the official installation guide

2. **Node.js** (v18+ recommended)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

3. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

---

## 📦 Installation & Setup

### Step 1: Clone or Extract the Project

```bash
# Navigate to the project directory
cd team-directory
```

### Step 2: Set Up the Backend (ColdFusion API)

```bash
# Navigate to the api folder
cd api

# Start the ColdFusion server using CommandBox
box server start

# The server will start on http://localhost:8080 by default
# If port 8080 is in use, CommandBox will choose another port
# Note the port number displayed in the terminal
```

**What happens on first start:**
- CommandBox downloads and installs Lucee (if not already installed)
- The `Application.cfc` runs and creates the SQLite database
- The database is initialized with the schema and sample data from `setup.sql`

**To verify the backend is running:**
- Open your browser and navigate to:
  ```
  http://localhost:8080/Employee.cfc?method=getAllEmployees
  ```
- You should see a JSON response with employee data

### Step 3: Set Up the Frontend (React Client)

Open a **new terminal window** (keep the ColdFusion server running in the first terminal).

```bash
# Navigate to the client folder from the project root
cd client

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev

# The React app will start on http://localhost:5173
# Open the URL shown in your terminal
```

**Note:** If your ColdFusion server is running on a port other than 8080, you'll need to update the API URL in `src/App.jsx`:

```javascript
const API_URL = 'http://localhost:YOUR_PORT/Employee.cfc?method=getAllEmployees';
```

---

## 🎯 Features

### Backend Features
- ✅ **RESTful API** using ColdFusion Components (`.cfc`)
- ✅ **SQLite Database** for lightweight, file-based data storage
- ✅ **Security Best Practices** using `<cfqueryparam>` to prevent SQL injection
- ✅ **CORS Headers** manually configured for cross-origin requests
- ✅ **Automatic Database Initialization** on first application start
- ✅ **Error Handling** with proper logging and error responses

### Frontend Features
- ✅ **Modern React** with functional components and hooks
- ✅ **Real-time Search** filtering by name or role
- ✅ **State Management** using `useState` and `useEffect`
- ✅ **Loading States** with animated spinner
- ✅ **Error Handling** with user-friendly error messages
- ✅ **Responsive Design** that works on desktop, tablet, and mobile
- ✅ **Professional UI** with modern aesthetics:
  - Gradient backgrounds
  - Glassmorphism effects
  - Smooth animations
  - Dark mode theme
  - Custom scrollbars

---

## 🖥️ Usage

### Viewing Employees
1. Open the React application in your browser (usually `http://localhost:5173`)
2. The application automatically fetches and displays all employees
3. Each employee is shown in a card with:
   - Avatar with initials
   - Full name
   - Role/Position
   - Employee ID

### Searching Employees
1. Use the search bar at the top of the page
2. Type any part of an employee's name or role
3. Results update in real-time as you type
4. Click the ✕ button or "Clear Search" to reset

---

## 🔧 Technical Details

### Backend Architecture

**Application.cfc**
- Defines application name and session management
- Configures SQLite datasource using JDBC
- Automatically initializes database on application start
- Provides global error handling

**Employee.cfc**
- Implements remote functions for REST API
- `getAllEmployees()`: Returns all employees in JSON format
- `searchEmployees(searchTerm)`: Demonstrates cfqueryparam with user input
- Manually sets CORS headers for cross-origin requests
- Returns standardized JSON responses with success/error handling

**Database Schema (setup.sql)**
```sql
Employees Table:
- ID (INTEGER, Primary Key, Auto-increment)
- FirstName (TEXT, Not Null)
- LastName (TEXT, Not Null)
- Role (TEXT, Not Null)
```

### Frontend Architecture

**Component Hierarchy**
```
App (Main Component)
├── SearchBar (Search functionality)
├── LoadingSpinner (Loading state)
├── ErrorMessage (Error state)
└── EmployeeGrid
    └── EmployeeCard × N (Individual employee cards)
```

**State Management**
```javascript
- employees: Array of all employee data
- filteredEmployees: Filtered array based on search
- searchQuery: Current search input
- isLoading: Boolean for loading state
- error: Error message if fetch fails
```

**Data Flow**
1. `useEffect` triggers API call on component mount
2. Fetch employee data from ColdFusion API
3. Store data in `employees` state
4. Filter data based on `searchQuery` into `filteredEmployees`
5. Render filtered employees in grid layout

---

## 🎨 Styling Approach

The application uses **Vanilla CSS** with:
- CSS Custom Properties (CSS Variables) for theming
- BEM-like naming conventions for clarity
- Modular component-based stylesheets
- Responsive design with media queries
- Smooth transitions and animations
- Dark mode color scheme

**Color Palette:**
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Accent: `#f093fb` (Pink)
- Background: `#0f172a` (Dark Blue)
- Surface: `#1e293b` (Lighter Dark Blue)

---

## 🔒 Security Considerations

### Implemented Security Measures

1. **SQL Injection Prevention**
   ```coldfusion
   // Using cfqueryparam in all queries
   qryEmployees.addParam(
       name = "searchPattern",
       value = "%" & arguments.searchTerm & "%",
       cfsqltype = "CF_SQL_VARCHAR"
   );
   ```

2. **CORS Configuration**
   ```coldfusion
   // Manually setting CORS headers
   response.setHeader("Access-Control-Allow-Origin", "*");
   response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
   response.setHeader("Access-Control-Allow-Headers", "Content-Type");
   ```

3. **Error Handling**
   - Try-catch blocks in all API methods
   - No sensitive information exposed in error messages
   - Logging for debugging without exposing to client

### Production Recommendations

For a production environment, consider:
- Restricting CORS to specific domains instead of `"*"`
- Implementing authentication and authorization
- Using HTTPS for all communications
- Adding rate limiting to prevent abuse
- Implementing input validation on both frontend and backend
- Using environment variables for configuration

---

## 🧪 Testing the Application

### Manual Testing Checklist

**Backend API:**
- [ ] Server starts successfully with `box server start`
- [ ] Database file is created (`teamdirectory.db`)
- [ ] API endpoint returns JSON: `http://localhost:8080/Employee.cfc?method=getAllEmployees`
- [ ] Response includes all 5 sample employees
- [ ] CORS headers are present in response

**Frontend:**
- [ ] Application loads without errors
- [ ] All 5 employees are displayed in cards
- [ ] Search functionality filters results in real-time
- [ ] Loading spinner shows during initial data fetch
- [ ] Error message displays if backend is not running
- [ ] Responsive design works on different screen sizes
- [ ] Animations and transitions are smooth

---

## 🐛 Troubleshooting

### Issue: Backend server won't start

**Solution:**
- Ensure CommandBox is properly installed: `box version`
- Check if port 8080 is available or use a different port
- Check CommandBox logs for detailed error messages

### Issue: Frontend can't connect to API

**Solution:**
- Verify backend server is running
- Check the API URL in `src/App.jsx` matches your server port
- Open browser DevTools Network tab to see actual request errors
- Verify CORS headers are being sent (check Network > Headers)

### Issue: Database not initializing

**Solution:**
- Delete `teamdirectory.db` file
- Restart the ColdFusion server
- Check CommandBox logs for SQL errors
- Verify SQLite JDBC driver is available

### Issue: Node version error when starting Vite

**Solution:**
- Update Node.js to version 18 or higher
- Or use a Node version manager (nvm) to switch versions
- The project will still work with Node 16 despite the warning, but updating is recommended

---

## 📚 Learning Resources

### ColdFusion
- [Lucee Documentation](https://docs.lucee.org/)
- [CommandBox Documentation](https://commandbox.ortusbooks.com/)
- [ColdFusion Components (CFC)](https://helpx.adobe.com/coldfusion/developing-applications/building-blocks-of-coldfusion-applications/building-and-using-coldfusion-components.html)

### React
- [React Documentation](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)
- [Vite Documentation](https://vitejs.dev/)

### SQLite
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [SQLite Tutorial](https://www.sqlitetutorial.net/)

---

## 👨‍💻 Development Notes

### Code Quality Standards Applied

✅ **Naming Conventions**
- CamelCase for JavaScript/React components
- PascalCase for ColdFusion components
- Descriptive variable and function names

✅ **Code Organization**
- Modular component structure
- Separation of concerns (logic, styling, markup)
- Clear file and folder hierarchy

✅ **Comments & Documentation**
- JSDoc-style comments for functions
- Inline comments explaining complex logic
- Comprehensive README documentation

✅ **Best Practices**
- DRY (Don't Repeat Yourself) principle
- Single Responsibility Principle for components
- PropTypes for type checking in React
- Error boundaries and proper error handling

---

## 🎓 Interview Talking Points

This project demonstrates:

1. **Full-Stack Development**: Seamless integration between ColdFusion backend and React frontend
2. **Database Design**: Proper schema design with SQLite
3. **API Development**: RESTful API design with proper HTTP methods and JSON responses
4. **Security Awareness**: SQL injection prevention using cfqueryparam
5. **Modern Frontend**: React hooks, state management, and component architecture
6. **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
7. **User Experience**: Loading states, error handling, and real-time search
8. **Code Quality**: Clean, readable, well-commented code following best practices
9. **Documentation**: Comprehensive README with setup instructions and troubleshooting

---

## 📝 License

This project is created for educational purposes as part of a technical interview assignment.

---

## 🙏 Acknowledgments

- Built with ❤️ using ColdFusion (Lucee) and React
- Demonstrates modern web development best practices
- Designed for the ColdFusion Intern position technical assessment

---

## 📧 Questions?

If you have any questions about this project, please feel free to reach out or open an issue in the repository.

**Happy Coding! 🚀**
