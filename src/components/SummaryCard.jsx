import React from 'react';

const SummaryCard = () => {
    return (
        <div className='grid grid-cols-4 gap-4'>
            <div className='bg-green-100 p-4 rounded-xl'>
                <p className='text-sm'>Task Completed</p>
                <h2 className='text-xl font-bold'>100 Completed</h2>
            </div>
            
            <div className='bg-yellow-100 p-4 rounded-xl'>
                <p className='text-sm'>Task ToDo</p>
                <h2 className='text-xl font-bond'>20 Tasks</h2>
            </div>
            
            <div className='bg-indigo-100 p-4 runded-xl'>
                <p className='text-sm'>In Progress</p>
                <h2 className='text-xl font-bond'>15 Tasks</h2>
            </div>
            
            <div className='bg-rose-100 p-4 rounded-xl'>
                <p className='text-sm'>Incomplete Task</p>
                <h2 className='text-xl font-bold'>15 Tasks</h2>
            </div>
        </div>
    );
};

export default SummaryCard;