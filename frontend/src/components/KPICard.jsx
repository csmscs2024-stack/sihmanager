import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function KPICard({ title, value, unit, icon, trend, delta }) {
    const getTrendIcon = () => {
        if (trend === 'up') return <TrendingUp size={16} className="text-green-500" />;
        if (trend === 'down') return <TrendingDown size={16} className="text-red-500" />;
        return <Minus size={16} className="text-gray-400" />;
    };

    const getTrendColor = () => {
        if (trend === 'up') return 'text-green-600';
        if (trend === 'down') return 'text-red-600';
        return 'text-gray-600';
    };

    return (
        <motion.div
            whileHover={{ y: -4, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-100 transition-all"
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-600">{title}</h3>
                {icon && <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>}
            </div>
            <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-gray-900">{value}</span>
                {unit && <span className="text-sm text-gray-500">{unit}</span>}
            </div>
            {delta !== undefined && (
                <div className={`flex items-center gap-1 text-sm ${getTrendColor()}`}>
                    {getTrendIcon()}
                    <span>{delta > 0 ? '+' : ''}{delta}%</span>
                </div>
            )}
        </motion.div>
    );
}
