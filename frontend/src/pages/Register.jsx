import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        batch: '',
        department: '',
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await register(formData);
        if (res.success) {
            navigate('/feed');
        } else {
            setError(res.msg);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 sm:px-6 lg:px-8 pt-20 pb-10 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-10 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl"></div>

            <div className="max-w-md w-full space-y-8 glass p-10 rounded-2xl shadow-2xl relative z-10 border border-white/5">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-extrabold text-white">
                        Create Account
                    </h2>
                    <p className="mt-2 text-center text-sm text-slate-400">
                        Join the community today.
                    </p>
                </div>
                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                    {error && <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-3 rounded text-sm text-center">{error}</div>}
                    <div className="space-y-4">
                        <input
                            name="name"
                            type="text"
                            required
                            className="input-field"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <input
                            name="email"
                            type="email"
                            required
                            className="input-field"
                            placeholder="Email address"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <input
                            name="password"
                            type="password"
                            required
                            className="input-field"
                            placeholder="Password (min 6 chars)"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <select
                                name="role"
                                className="input-field cursor-pointer appearance-none"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="student" className="bg-slate-800 text-white">Student</option>
                                <option value="alumni" className="bg-slate-800 text-white">Alumni</option>
                            </select>
                            <input
                                name="batch"
                                type="text"
                                className="input-field"
                                placeholder={formData.role === 'student' ? 'Year (e.g. 3rd)' : 'Batch (e.g. 2023)'}
                                value={formData.batch}
                                onChange={handleChange}
                            />
                        </div>
                        <input
                            name="department"
                            type="text"
                            required
                            className="input-field"
                            placeholder="Department (e.g. CSE)"
                            value={formData.department}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-secondary hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 shadow-lg shadow-emerald-500/20"
                        >
                            Get Started
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
