import { useState, useEffect } from 'react';
import './App.css';
import EmployeeCard from './components/EmployeeCard';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:8080/Employee.cfc?method=getAllEmployees';

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
          setEmployees(data.data);
          setFilteredEmployees(data.data);
        } else {
          throw new Error(data.message || 'Failed to fetch employees');
        }
      } catch (err) {
        console.error('Error fetching employees:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = employees.filter((employee) => {
        const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();
        const role = employee.role.toLowerCase();
        return fullName.includes(query) || role.includes(query);
      });
      setFilteredEmployees(filtered);
    }
  }, [searchQuery, employees]);

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">👥</span>
            Team Directory
          </h1>
          <p className="app-subtitle">
            Meet our talented team members
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            resultsCount={filteredEmployees.length}
            totalCount={employees.length}
          />

          {isLoading && <LoadingSpinner />}

          {error && (
            <ErrorMessage
              message={error}
              apiUrl={API_URL}
            />
          )}

          {!isLoading && !error && (
            <>
              {filteredEmployees.length > 0 ? (
                <div className="employee-grid">
                  {filteredEmployees.map((employee) => (
                    <EmployeeCard
                      key={employee.id}
                      employee={employee}
                    />
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <p className="no-results-icon">🔍</p>
                  <p className="no-results-text">
                    No employees found matching "{searchQuery}"
                  </p>
                  <button
                    className="clear-search-btn"
                    onClick={() => setSearchQuery('')}
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
