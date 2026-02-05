import React from 'react'

const StatusMessage = ({status}: { status: string }) => {
        if (status === 'loading') {
            return <div>loading...</div>
        }
        if (status === 'error') {
            return <div>there was an error!</div>
        }
        if (status === 'success') {
            return <div>data fetched successfully!</div>
        }
        return <div>unknown status</div>
}

export default StatusMessage