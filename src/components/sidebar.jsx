import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext"; // Context yo'lini tekshirib oling

const Sidebar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <>
            <div className="side">
                <div className="side_logo">
                    <h1>BEKO<span>WEB</span></h1>
                </div>
                <div className="all_links">
                    <NavLink to="/users">Users</NavLink>
                    <NavLink to="/posts">Posts</NavLink>
                    <NavLink to="/repiest">Repiest</NavLink>
                    <NavLink to="/products">Products</NavLink>
                    <NavLink to="/comments">Comments</NavLink>
                </div>
                <div className="dark_mode">
                    <button
                        className={theme === 'dark' ? 'active-theme' : ''}
                        onClick={() => toggleTheme('dark')}
                    >
                        Dark Mode
                    </button>
                    <button
                        className={theme === 'light' ? 'active-theme' : ''}
                        onClick={() => toggleTheme('light')}
                    >
                        Light Mode
                    </button>
                </div>
            </div>
        </>
    );
};

export default Sidebar;