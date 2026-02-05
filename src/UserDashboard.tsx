import React from 'react'

const UserDashboard = ({role} :{role: string}) => {
    const renderContent = () => {
        switch(role) {
            case 'admin':
                return <div>Welcome, Admin! You have full access.</div>;
            case 'user':
                return <div>Welcome, User! You have limited access.</div>;
            default:
                return <div>Welcome, Guest! Please log in to access more features.</div>;
        }
    }
    return (
        <div>
            {renderContent()}
        </div>
    )
        }

export default UserDashboard