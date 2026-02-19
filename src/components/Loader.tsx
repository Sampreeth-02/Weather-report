import React from 'react';
import './Loader.css';

const Loader: React.FC = () => {
    return (
        <div className="loader-container">
            <div className="spinner">
                <div className="double-bounce1"></div>
                <div className="double-bounce2"></div>
            </div>
            <p>Fetching weather data...</p>
        </div>
    );
};

export default Loader;
