import PropTypes from 'prop-types';
import './SearchBar.css';

function SearchBar({ searchQuery, onSearchChange, resultsCount, totalCount }) {
    const handleInputChange = (e) => {
        onSearchChange(e.target.value);
    };

    const handleClear = () => {
        onSearchChange('');
    };

    return (
        <div className="search-bar">
            <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name or role..."
                    value={searchQuery}
                    onChange={handleInputChange}
                    aria-label="Search employees"
                />

                {searchQuery && (
                    <button
                        className="search-clear-btn"
                        onClick={handleClear}
                        aria-label="Clear search"
                        type="button"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="search-results-count">
                {searchQuery ? (
                    <span className="results-text">
                        Showing <strong>{resultsCount}</strong> of <strong>{totalCount}</strong> employees
                    </span>
                ) : (
                    <span className="results-text">
                        <strong>{totalCount}</strong> {totalCount === 1 ? 'employee' : 'employees'} total
                    </span>
                )}
            </div>
        </div>
    );
}

SearchBar.propTypes = {
    searchQuery: PropTypes.string.isRequired,
    onSearchChange: PropTypes.func.isRequired,
    resultsCount: PropTypes.number.isRequired,
    totalCount: PropTypes.number.isRequired,
};

export default SearchBar;
