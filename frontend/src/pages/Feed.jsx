import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState({ content: '', type: 'update' });
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [activeCommentPost, setActiveCommentPost] = useState(null); // ID of post with active comment section
    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/posts', {
                headers: { 'x-auth-token': token },
            });
            const data = await res.json();
            setPosts(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token,
                },
                body: JSON.stringify(newPost),
            });
            if (res.ok) {
                setNewPost({ content: '', type: 'update' });
                if (user.role === 'admin') {
                    fetchPosts();
                } else {
                    alert('Post submitted for approval!');
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleLike = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/posts/like/${id}`, {
                method: 'PUT',
                headers: { 'x-auth-token': token },
            });
            const likes = await res.json();
            setPosts(posts.map(post => post._id === id ? { ...post, likes } : post));
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e, postId) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/posts/comment/${postId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify({ text: commentText })
            });
            const comments = await res.json();
            setPosts(posts.map(post => post._id === postId ? { ...post, comments } : post));
            setCommentText('');
        } catch (err) {
            console.error(err);
        }
    }

    const toggleComments = (postId) => {
        if (activeCommentPost === postId) {
            setActiveCommentPost(null);
        } else {
            setActiveCommentPost(postId);
        }
    }

    return (
        <div className="min-h-screen bg-slate-900 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-8">

                {/* Create Post Widget - Only for Alumni and Admin */}
                {user && user.role !== 'student' && (
                    <div className="card animate-slide-up border-slate-700">
                        <div className="flex items-start space-x-4">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                                {user?.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <form onSubmit={handleCreatePost}>
                                    <textarea
                                        className="w-full border border-slate-700 bg-slate-900/50 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                                        rows="3"
                                        placeholder={`What's on your mind, ${user?.name}?`}
                                        value={newPost.content}
                                        onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                                        required
                                    ></textarea>
                                    <div className="flex justify-between items-center mt-3">
                                        <select
                                            className="text-sm text-slate-400 bg-slate-800 border-none rounded focus:ring-0 cursor-pointer hover:text-white transition"
                                            value={newPost.type}
                                            onChange={(e) => setNewPost({ ...newPost, type: e.target.value })}
                                        >
                                            <option value="update" className="bg-slate-800">General Update</option>
                                            <option value="event" className="bg-slate-800">Event</option>
                                            <option value="job" className="bg-slate-800">Job Opportunity</option>
                                            <option value="query" className="bg-slate-800">Question</option>
                                        </select>
                                        <button type="submit" className="btn-primary py-1.5 px-6 text-sm">
                                            Post
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}

                {/* Posts Feed */}
                <div className="space-y-6">
                    {loading ? (
                        <div className="text-center text-slate-500">Loading updates...</div>
                    ) : posts.length === 0 ? (
                        <div className="text-center text-slate-500 card border-dashed border-slate-700 bg-transparent">No posts yet. Be the first to share!</div>
                    ) : (
                        posts.map((post) => {
                            const isLiked = post.likes && post.likes.some(like => like.user === user._id);
                            return (
                                <div key={post._id} className="card animate-fade-in hover:border-slate-600 transition-all duration-300">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold">
                                                {post.user?.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-100">{post.user?.name}</h3>
                                                <p className="text-xs text-slate-400 capitalize">{post.user?.role} • {new Date(post.createdAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                                    ${post.type === 'job' ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-500/20' :
                                                post.type === 'event' ? 'bg-purple-900/30 text-purple-400 border border-purple-500/20' :
                                                    'bg-slate-700 text-slate-300 border border-slate-600'}`}>
                                            {post.type.toUpperCase()}
                                        </span>
                                    </div>

                                    <p className="text-gray-300 mb-4 whitespace-pre-wrap leading-relaxed">{post.content}</p>

                                    {/* Action Bar */}
                                    <div className="flex items-center space-x-6 border-t border-slate-700/50 pt-3">
                                        <button
                                            onClick={() => handleLike(post._id)}
                                            className={`flex items-center space-x-1.5 transition group ${isLiked ? 'text-pink-500' : 'text-slate-400 hover:text-slate-200'}`}
                                        >
                                            <span className={`text-xl transform transition-transform group-hover:scale-110 ${isLiked ? 'scale-110' : ''}`}>
                                                {isLiked ? '❤️' : '🤍'}
                                            </span>
                                            <span className="font-medium text-sm">{post.likes ? post.likes.length : 0}</span>
                                        </button>

                                        <button
                                            onClick={() => toggleComments(post._id)}
                                            className="flex items-center space-x-1.5 text-slate-400 hover:text-slate-200 transition group"
                                        >
                                            <span className="text-xl transform transition-transform group-hover:scale-110">💬</span>
                                            <span className="font-medium text-sm">{post.comments ? post.comments.length : 0}</span>
                                        </button>
                                    </div>

                                    {/* Comments Section */}
                                    {activeCommentPost === post._id && (
                                        <div className="mt-4 pt-4 border-t border-slate-700/30 animated-fade-in">
                                            {/* Create Comment */}
                                            <form onSubmit={(e) => handleComment(e, post._id)} className="flex gap-2 mb-4">
                                                <input
                                                    type="text"
                                                    className="flex-1 bg-slate-900/50 border border-slate-700 rounded-full px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-indigo-500 transition"
                                                    placeholder="Write a comment..."
                                                    value={commentText}
                                                    onChange={(e) => setCommentText(e.target.value)}
                                                />
                                                <button
                                                    type="submit"
                                                    disabled={!commentText.trim()}
                                                    className="text-indigo-400 font-semibold text-sm disabled:opacity-50 hover:text-indigo-300 px-2"
                                                >
                                                    Post
                                                </button>
                                            </form>

                                            {/* Comment List */}
                                            <div className="space-y-3">
                                                {post.comments && post.comments.length > 0 ? (
                                                    post.comments.map(comment => (
                                                        <div key={comment._id} className="flex gap-3">
                                                            <div className="h-8 w-8 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center text-xs text-white font-bold">
                                                                {comment.name?.charAt(0)}
                                                            </div>
                                                            <div className="flex-1 bg-slate-800/50 rounded-2xl px-4 py-2">
                                                                <div className="flex justify-between items-baseline">
                                                                    <span className="font-bold text-sm text-gray-200">{comment.name}</span>
                                                                    <span className="text-xs text-slate-500">{new Date(comment.date).toLocaleDateString()}</span>
                                                                </div>
                                                                <p className="text-sm text-gray-400 mt-1">{comment.text}</p>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <p className="text-center text-slate-600 text-sm italic py-2">No comments yet.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default Feed;
