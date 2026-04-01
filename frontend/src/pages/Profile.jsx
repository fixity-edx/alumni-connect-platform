import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user: authUser } = useAuth();
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        bio: '',
        skills: '',
        currentPosition: '',
        company: ''
    });

    useEffect(() => {
        if (authUser) {
            fetchProfile();
        }
    }, [authUser]);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/users/profile', {
                headers: { 'x-auth-token': token },
            });
            const data = await res.json();
            setUser(data);
            setFormData({
                bio: data.bio || '',
                skills: data.skills ? data.skills.join(', ') : '',
                currentPosition: data.currentPosition || '',
                company: data.company || ''
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/users/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            setUser(data);
            setIsEditing(false);
        } catch (err) {
            console.error(err);
        }
    };

    if (!user) return <div className="min-h-screen pt-24 text-center text-slate-400 bg-slate-900">Loading profile...</div>;

    return (
        <div className="min-h-screen bg-slate-900 pt-24 pb-12 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
                {/* Header Card */}
                <div className="glass rounded-3xl p-8 relative overflow-hidden mb-8 border border-white/5">
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-900/80 to-purple-900/80"></div>
                    <div className="absolute top-0 left-0 w-full h-32 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>

                    <div className="relative flex flex-col md:flex-row items-end md:items-center pt-16 space-y-4 md:space-y-0 md:space-x-8">
                        <div className="h-32 w-32 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-5xl font-bold text-white shadow-2xl z-10 shrink-0">
                            {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 text-center md:text-left z-10 mb-2">
                            <h1 className="text-3xl font-bold text-white tracking-tight">{user.name}</h1>
                            <p className="text-slate-300 font-medium capitalize mt-1 text-lg">
                                {user.currentPosition ? `${user.currentPosition} at ${user.company}` : `${user.role} • ${user.department}`}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
                                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 text-gray-200 rounded-full text-xs font-semibold tracking-wide uppercase">
                                    {user.role === 'student' ? 'Batch ' : 'Class of '}{user.batch}
                                </span>
                            </div>
                        </div>
                        <div className="z-10 w-full md:w-auto">
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="w-full md:w-auto px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition border border-slate-600 shadow-lg"
                            >
                                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Info */}
                    <div className="lg:col-span-2 space-y-6">
                        {isEditing ? (
                            <form onSubmit={handleSubmit} className="card bg-slate-800 p-6 rounded-2xl shadow-lg space-y-6 animate-fade-in border border-slate-700">
                                <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-4">Edit Info</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-1">Current Position</label>
                                        <input
                                            type="text" name="currentPosition"
                                            value={formData.currentPosition} onChange={handleChange}
                                            className="input-field" placeholder="e.g. Software Engineer"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-1">Company</label>
                                        <input
                                            type="text" name="company"
                                            value={formData.company} onChange={handleChange}
                                            className="input-field" placeholder="e.g. Google"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Bio</label>
                                    <textarea
                                        name="bio" rows="4"
                                        value={formData.bio} onChange={handleChange}
                                        className="input-field resize-none leading-relaxed" placeholder="Tell us about yourself..."
                                    ></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Skills (comma separated)</label>
                                    <input
                                        type="text" name="skills"
                                        value={formData.skills} onChange={handleChange}
                                        className="input-field" placeholder="React, Node.js, Python..."
                                    />
                                </div>
                                <div className="flex justify-end pt-2">
                                    <button type="submit" className="btn-primary" onClick={() => { }}>Save Changes</button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="card bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
                                    <div className="flex items-center space-x-2 mb-4">
                                        <span className="text-xl">📝</span>
                                        <h3 className="text-xl font-bold text-white">About</h3>
                                    </div>
                                    <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                                        {user.bio || "No bio added yet. Click 'Edit Profile' to introduce yourself!"}
                                    </p>
                                </div>

                                <div className="card bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
                                    <div className="flex items-center space-x-2 mb-4">
                                        <span className="text-xl">🛠️</span>
                                        <h3 className="text-xl font-bold text-white">Skills</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {user.skills && user.skills.length > 0 ? (
                                            user.skills.map((skill, index) => (
                                                <span key={index} className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-500/20 transition cursor-default">
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-slate-500 text-sm italic">No skills listed yet.</p>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="card bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
                            <h3 className="text-lg font-bold text-white mb-6 border-b border-slate-700 pb-3">Contact Info</h3>
                            <ul className="space-y-4 text-slate-300">
                                <li className="flex items-start">
                                    <span className="mr-3 text-lg p-1 bg-slate-700 rounded">📧</span>
                                    <span className="break-all pt-1">{user.email}</span>
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-3 text-lg p-1 bg-slate-700 rounded">📍</span>
                                    <span className="pt-1">Hyderabad, India</span>
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-3 text-lg p-1 bg-slate-700 rounded">🎓</span>
                                    <span className="pt-1">{user.department}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
