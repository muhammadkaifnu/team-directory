import './LoadingSpinner.css';

function LoadingSpinner() {
    return (
        <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading employees...</p>
        </div>
    );
}

export default LoadingSpinner;
