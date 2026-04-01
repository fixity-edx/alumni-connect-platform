import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass fixed w-full z-50 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400">
                            AlumniConnect
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-6">
                            <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition duration-200">Home</Link>
                            {user ? (
                                <>
                                    <Link to="/feed" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition duration-200">Feed</Link>
                                    <Link to="/profile" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition duration-200">Profile</Link>
                                    {user.role === 'admin' && (
                                        <Link to="/admin" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition duration-200">Admin</Link>
                                    )}
                                    <button onClick={handleLogout} className="bg-primary hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition shadow-lg shadow-indigo-500/20">
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md transition duration-200">Login</Link>
                                    <Link to="/register" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg transition shadow-lg shadow-emerald-500/20 font-medium">Register</Link>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-800 focus:outline-none">
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-white/5">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="block text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Home</Link>
                        {user ? (
                            <>
                                <Link to="/feed" className="block text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Feed</Link>
                                <Link to="/profile" className="block text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Profile</Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="block text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Admin</Link>
                                )}
                                <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium bg-primary text-white mt-4">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="block text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Login</Link>
                                <Link to="/register" className="block text-gray-300 hover:text-white hover:bg-slate-800 px-3 py-2 rounded-md text-base font-medium">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
