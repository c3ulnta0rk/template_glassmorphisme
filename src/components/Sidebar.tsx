import React from 'react';
import './Sidebar.css';

interface SidebarProps {
    currentPage: string;
    onNavigate: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <h3>Glass App</h3>
            </div>
            <nav className="sidebar-nav">
                <button
                    className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
                    onClick={() => onNavigate('home')}
                >
                    Home
                </button>
                <button
                    className={`nav-item ${currentPage === 'about' ? 'active' : ''}`}
                    onClick={() => onNavigate('about')}
                >
                    About
                </button>
            </nav>
        </div>
    );
};

export default Sidebar;
