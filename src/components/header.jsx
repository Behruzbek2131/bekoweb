import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Header = () => {
    const location = useLocation();
    const [time, setTime] = useState(new Date());

    // Har soniyada vaqtni yangilab turish uchun useEffect
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer); // Komponent o'chganda taymerni tozalash
    }, []);

    const getTitle = (path) => {
        switch (path) {
            case '/users': return 'Users List';
            case '/posts': return 'All Posts';
            case '/repiest': return 'Repiest Panel';
            case '/products': return 'Products Catalog';
            case '/comments': return 'User Comments';
            default: return 'Dashboard';
        }
    };

    // Soatni formatlash (soat:daqiqa:soniya)
    const formatTime = (date) => {
        return date.toLocaleTimeString('uz-UZ', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    // Sanani formatlash (kun.oy.yil)
    const formatDate = (date) => {
        return date.toLocaleDateString('uz-UZ', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).replace(/\./g, '/'); // Nuqtalarni / belgisiga almashtiradi
    };

    return (
        <div className="header_container">
            <div className="header_left">
                <h2>{getTitle(location.pathname)}</h2>
            </div>

            <div className="header_right">
                <div className="realtime_clock">
                    <span className="clock_date">{formatDate(time)}</span>
                    <span className="clock_time">{formatTime(time)}</span>
                </div>
            </div>
        </div>
    );
};

export default Header;