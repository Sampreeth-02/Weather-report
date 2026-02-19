import React, { useState, useEffect } from 'react';
import { Clock as ClockIcon } from 'lucide-react';
import './Clock.css';

const Clock: React.FC = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div className="clock-card glass-card">
            <div className="clock-icon-wrapper">
                <ClockIcon className="clock-icon" size={24} />
            </div>
            <div className="clock-content">
                <div className="time-string">{formatTime(time)}</div>
                <div className="date-string">{formatDate(time)}</div>
            </div>
        </div>
    );
};

export default Clock;
