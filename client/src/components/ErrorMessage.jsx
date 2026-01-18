import PropTypes from 'prop-types';
import './ErrorMessage.css';

function ErrorMessage({ message, apiUrl }) {
    return (
        <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h3 className="error-title">Unable to Load Employees</h3>
            <p className="error-message">{message}</p>

            <div className="error-details">
                <p className="error-detail-title">Troubleshooting steps:</p>
                <ul className="error-list">
                    <li>Ensure the ColdFusion server is running on port 8080</li>
                    <li>Check that the API endpoint is accessible: <code>{apiUrl}</code></li>
                    <li>Verify CORS headers are properly configured in Employee.cfc</li>
                    <li>Check browser console for detailed error messages</li>
                </ul>
            </div>

            <button
                className="error-retry-btn"
                onClick={() => window.location.reload()}
            >
                Retry
            </button>
        </div>
    );
}

ErrorMessage.propTypes = {
    message: PropTypes.string.isRequired,
    apiUrl: PropTypes.string.isRequired,
};

export default ErrorMessage;
