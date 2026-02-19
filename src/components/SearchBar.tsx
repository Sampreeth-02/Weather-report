import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import './SearchBar.css';

interface SearchBarProps {
    onSearch: (city: string) => void;
    onLocationClick: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onLocationClick }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
            setQuery('');
        }
    };

    return (
        <div className="search-container">
            <form className="search-form" onSubmit={handleSubmit}>
                <div className="input-wrapper">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search for a city..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <button type="submit" className="search-btn">Search</button>
            </form>
            <button className="location-btn" onClick={onLocationClick} title="Get my location">
                <MapPin size={24} />
            </button>
        </div>
    );
};

export default SearchBar;
