import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
            aria-label="Toggle Theme"
        >
            {theme === 'light' ? (
                <span className="text-2xl">🌙</span> // Moon for dark mode
            ) : (
                <span className="text-2xl">☀️</span> // Sun for light mode
            )}
        </button>
    );
};

export default ThemeToggle;
