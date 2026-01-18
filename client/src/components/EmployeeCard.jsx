import PropTypes from 'prop-types';
import './EmployeeCard.css';

function EmployeeCard({ employee }) {
    const getInitials = () => {
        return `${employee.firstName.charAt(0)}${employee.lastName.charAt(0)}`.toUpperCase();
    };

    const getAvatarColor = () => {
        const colors = [
            '#667eea',
            '#764ba2',
            '#f093fb',
            '#4facfe',
            '#43e97b',
            '#fa709a',
            '#30cfd0',
            '#a8edea',
        ];
        return colors[employee.id % colors.length];
    };

    return (
        <div className="employee-card">
            <div
                className="employee-avatar"
                style={{ backgroundColor: getAvatarColor() }}
            >
                <span className="employee-initials">{getInitials()}</span>
            </div>

            <div className="employee-info">
                <h3 className="employee-name">
                    {employee.firstName} {employee.lastName}
                </h3>
                <p className="employee-role">{employee.role}</p>
            </div>

            <div className="employee-badge">
                <span className="badge-label">ID:</span>
                <span className="badge-value">{employee.id}</span>
            </div>
        </div>
    );
}

EmployeeCard.propTypes = {
    employee: PropTypes.shape({
        id: PropTypes.number.isRequired,
        firstName: PropTypes.string.isRequired,
        lastName: PropTypes.string.isRequired,
        role: PropTypes.string.isRequired,
    }).isRequired,
};

export default EmployeeCard;
