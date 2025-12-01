import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, DollarSign, TrendingUp, Activity, Lightbulb, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

const Layout = ({ children }) => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard Home', path: '/dashboard/analytics', icon: LayoutDashboard },
        { name: 'Revenue', path: '/dashboard/revenue', icon: DollarSign },
        { name: 'Expenses', path: '/dashboard/expenses', icon: Activity },
        { name: 'Prediction', path: '/dashboard/prediction', icon: TrendingUp },
        { name: 'Insights', path: '/dashboard/insights', icon: Lightbulb },
        { name: 'Settings', path: '/dashboard/settings', icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-gray-900 text-white">
            {/* Sidebar */}
            <div className="w-64 bg-gray-800 flex flex-col">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-blue-400">H2 Analytics</h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    'flex items-center px-4 py-3 rounded-lg transition-colors',
                                    isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                                )}
                            >
                                <Icon className="w-5 h-5 mr-3" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-4 border-t border-gray-700">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-gray-800 shadow-md p-4 flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-gray-200">
                        {navItems.find((i) => i.path === location.pathname)?.name || 'Dashboard'}
                    </h2>
                    <div className="flex items-center">
                        <span className="text-gray-400 mr-4">Welcome, {user?.username}</span>
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            {user?.username?.[0]?.toUpperCase()}
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto p-6 bg-gray-900">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
