import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-900 pt-16 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob"></div>
                <div className="absolute top-40 right-10 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-10 left-1/3 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="mb-12 lg:mb-0 animate-slide-up text-center lg:text-left">
                        <div className="inline-block px-4 py-1 rounded-full bg-slate-800 border border-slate-700 text-indigo-400 text-sm font-medium mb-6">
                            🚀 The Future of Alumni Networking
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
                            Connect with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Alumni</span> <br />
                            Shape the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Future.</span>
                        </h1>
                        <p className="mt-6 text-xl text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            Join our exclusive network of students and graduates. Share opportunities, mentor the next generation, and stay updated with your alma mater.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link to="/register" className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/30 hover:bg-indigo-600 transform hover:scale-105 transition duration-300 ring-2 ring-transparent hover:ring-indigo-500/50">
                                Get Started
                            </Link>
                            <Link to="/login" className="px-8 py-4 bg-slate-800 text-white border border-slate-700 rounded-xl font-bold text-lg hover:bg-slate-700 shadow-lg transform hover:scale-105 transition duration-300">
                                Sign In
                            </Link>
                        </div>
                    </div>

                    <div className="relative animate-fade-in delay-200 hidden lg:block">
                        <div className="glass rounded-3xl p-8 relative z-10 transform -rotate-2 hover:rotate-0 transition duration-500 border border-slate-700/50 shadow-2xl shadow-black/50">
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="h-14 w-14 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 p-0.5">
                                        <div className="h-full w-full bg-slate-800 rounded-full"></div>
                                    </div>
                                    <div>
                                        <div className="h-4 w-32 bg-slate-700 rounded animate-pulse"></div>
                                        <div className="h-3 w-20 bg-slate-800 rounded mt-2"></div>
                                    </div>
                                </div>
                                <div className="h-32 bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                                    <p className="text-slate-400 text-sm italic">
                                        "This platform changed my career path. I found a mentor who guided me through my first interviews!"
                                    </p>
                                    <div className="mt-4 flex gap-2">
                                        <div className="h-6 w-16 bg-slate-700 rounded-full text-xs flex items-center justify-center text-slate-400">#Career</div>
                                        <div className="h-6 w-16 bg-slate-700 rounded-full text-xs flex items-center justify-center text-slate-400">#Tech</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Cards */}
                        <div className="absolute -top-10 -right-10 glass p-4 rounded-2xl animate-bounce" style={{ animationDuration: '3s' }}>
                            <span className="text-3xl">🎓</span>
                        </div>
                        <div className="absolute -bottom-5 -left-5 glass p-4 rounded-2xl animate-bounce" style={{ animationDuration: '4s' }}>
                            <span className="text-3xl">💼</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-slate-900 py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                            Why Join Us?
                        </h2>
                        <p className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto">
                            Unlock the power of your university network.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Mentorship', desc: 'Connect with experienced alumni for guidance.', icon: '🎓' },
                            { title: 'Job Opportunities', desc: 'Exclusive job postings and referrals.', icon: '💼' },
                            { title: 'Events', desc: 'Stay updated with reunions and meetups.', icon: '📅' },
                        ].map((feature, idx) => (
                            <div key={idx} className="card hover:-translate-y-2 group bg-slate-800 border-slate-700">
                                <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-2xl mb-4 group-hover:bg-indigo-500/20 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                <p className="text-slate-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
