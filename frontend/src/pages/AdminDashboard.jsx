import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const [pendingPosts, setPendingPosts] = useState([]);
    const [users, setUsers] = useState([]);
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('posts'); // 'posts' or 'users'

    useEffect(() => {
        if (user && user.role === 'admin') {
            fetchPendingPosts();
            fetchUsers();
        }
    }, [user]);

    const fetchPendingPosts = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/posts/pending', {
                headers: { 'x-auth-token': token },
            });
            const data = await res.json();
            setPendingPosts(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/users/all', {
                headers: { 'x-auth-token': token },
            });
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            console.error(err);
        }
    };

    const approvePost = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:5000/api/posts/approve/${id}`, {
                method: 'PUT',
                headers: { 'x-auth-token': token },
            });
            setPendingPosts(pendingPosts.filter(p => p._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const deleteUser = async (id) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        try {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:5000/api/users/${id}`, {
                method: 'DELETE',
                headers: { 'x-auth-token': token },
            });
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            console.error(err);
        }
    }

    const verifyAlumni = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/users/verify/${id}`, {
                method: 'PUT',
                headers: { 'x-auth-token': token },
            });
            if (res.ok) {
                // Update local state
                setUsers(users.map(u => u._id === id ? { ...u, isVerified: true } : u));
            }
        } catch (err) {
            console.error(err);
        }
    }

    if (!user || user.role !== 'admin') return <div className="pt-24 text-center text-slate-400 bg-slate-900 min-h-screen">Access Denied</div>;

    return (
        <div className="min-h-screen bg-slate-900 pt-24 pb-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                    <div className="space-x-4">
                        <button
                            onClick={() => setActiveTab('posts')}
                            className={`px-4 py-2 rounded-lg font-medium transition ${activeTab === 'posts' ? 'bg-primary text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                            Pending Posts
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`px-4 py-2 rounded-lg font-medium transition ${activeTab === 'users' ? 'bg-primary text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                            Manage Users
                        </button>
                    </div>
                </div>

                {activeTab === 'posts' ? (
                    <div className="bg-slate-800 rounded-xl shadow p-6 border border-slate-700">
                        <h2 className="text-xl font-semibold mb-4 text-white">Pending Posts ({pendingPosts.length})</h2>
                        <div className="space-y-4">
                            {pendingPosts.length === 0 ? (
                                <p className="text-slate-500 italic">No posts waiting for approval.</p>
                            ) : (
                                pendingPosts.map(post => (
                                    <div key={post._id} className="border border-slate-700 bg-slate-900 p-4 rounded-lg flex justify-between items-start">
                                        <div className="flex-1 mr-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <span className="font-bold text-white">{post.user?.name}</span>
                                                <span className="text-xs px-2 py-0.5 rounded bg-blue-900/30 text-blue-300 border border-blue-500/20 capitalize">{post.type}</span>
                                                <span className="text-xs text-slate-500">{new Date(post.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <p className="text-gray-300 whitespace-pre-wrap">{post.content}</p>
                                        </div>
                                        <button
                                            onClick={() => approvePost(post._id)}
                                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-sm transition shadow-lg shadow-emerald-500/20 whitespace-nowrap"
                                        >
                                            Approve
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="bg-slate-800 rounded-xl shadow border border-slate-700 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-left text-sm text-slate-400">
                                <thead className="bg-slate-900/50 text-slate-200 uppercase font-medium">
                                    <tr>
                                        <th className="px-6 py-4">Name</th>
                                        <th className="px-6 py-4">Role</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700">
                                    {users.map(u => (
                                        <tr key={u._id} className="hover:bg-slate-700/30 transition">
                                            <td className="px-6 py-4 font-medium text-white">{u.name}</td>
                                            <td className="px-6 py-4 capitalize">
                                                <span className={`px-2 py-1 rounded text-xs ${u.role === 'admin' ? 'bg-purple-900/30 text-purple-300' : u.role === 'alumni' ? 'bg-indigo-900/30 text-indigo-300' : 'bg-slate-700 text-slate-300'}`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">{u.email}</td>
                                            <td className="px-6 py-4">
                                                {u.role === 'alumni' && (
                                                    u.isVerified ? (
                                                        <span className="text-emerald-400 flex items-center gap-1">✅ Verified</span>
                                                    ) : (
                                                        <button onClick={() => verifyAlumni(u._id)} className="text-amber-400 hover:text-amber-300 underline">Verify Now</button>
                                                    )
                                                )}
                                                {u.role === 'student' && <span className="text-slate-500">Active</span>}
                                                {u.role === 'admin' && <span className="text-purple-400">System</span>}
                                            </td>
                                            <td className="px-6 py-4">
                                                {u.role !== 'admin' && (
                                                    <button onClick={() => deleteUser(u._id)} className="text-red-400 hover:text-red-300 hover:bg-red-900/20 px-3 py-1 rounded transition">
                                                        Delete
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
