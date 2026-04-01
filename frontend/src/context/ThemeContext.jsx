import { createContext, useContext } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    // We just return children now since theme is permanently dark
    // But keeping the context prevents breaking imports in other files
    return (
        <ThemeContext.Provider value={{ theme: 'dark', toggleTheme: () => { } }}>
            {children}
        </ThemeContext.Provider>
    );
};
