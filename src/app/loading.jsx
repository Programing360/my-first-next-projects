'use clients'
import React from 'react';
import { BounceLoader } from 'react-spinners';

const loading = () => {
    return (
        <div className='min-h-screen flex items-center justify-center'>
            <BounceLoader />
            <h1 className='text-5xl font-bold'>Global Loading......</h1>
        </div>
    );
};

export default loading;