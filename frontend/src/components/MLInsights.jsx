import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, AlertCircle, Lightbulb, Server, Database } from 'lucide-react';

export default function MLInsights({ forecasts, metrics, explanations, loading, error, source }) {
    if (loading) {
        return (
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="text-purple-600" />
                    <h3 className="text-xl font-semibold text-gray-800">AI Insights</h3>
                </div>
                <div className="animate-pulse space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                    <AlertCircle className="text-red-600" />
                    <h3 className="text-xl font-semibold text-gray-800">AI Insights</h3>
                </div>
                <p className="text-red-600">{error}</p>
                <p className="text-sm text-gray-600 mt-2">Showing last known forecast data.</p>
            </div>
        );
    }

    const generateInsights = () => {
        if (!forecasts || forecasts.length === 0) return [];

        const insights = [];
        const avgForecast = forecasts.reduce((sum, f) => sum + f.predictedKg, 0) / forecasts.length;

        insights.push({
            icon: TrendingUp,
            color: 'text-green-600',
            bg: 'bg-green-50',
            text: `Average forecasted production: ${avgForecast.toFixed(1)} kg/day over the next ${forecasts.length} days.`
        });

        if (metrics) {
            insights.push({
                icon: Lightbulb,
                color: 'text-blue-600',
                bg: 'bg-blue-50',
                text: `Model accuracy: ${((1 - metrics.mape) * 100).toFixed(1)}% (MAPE: ${(metrics.mape * 100).toFixed(1)}%)`
            });
        }

        if (explanations && explanations.length > 0) {
            const topFeature = explanations[0];
            insights.push({
                icon: Sparkles,
                color: 'text-purple-600',
                bg: 'bg-purple-50',
                text: `Top influencing factor: ${topFeature.feature} (${(topFeature.impact * 100).toFixed(0)}% impact)`
            });
        }

        return insights;
    };

    const insights = generateInsights();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg p-6"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Sparkles className="text-purple-600" />
                    <h3 className="text-xl font-semibold text-gray-800">AI Insights</h3>
                </div>
                {source && (
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${source === 'ml_service'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                        {source === 'ml_service' ? <Server size={12} /> : <Database size={12} />}
                        <span>{source === 'ml_service' ? 'Live ML' : 'Fallback'}</span>
                    </div>
                )}
            </div>

            <div className="space-y-3">
                {insights.map((insight, idx) => {
                    const Icon = insight.icon;
                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.1 }}
                            className={`${insight.bg} p-4 rounded-lg flex items-start gap-3`}
                        >
                            <Icon className={`${insight.color} mt-0.5 flex-shrink-0`} size={20} />
                            <p className="text-sm text-gray-700">{insight.text}</p>
                        </motion.div>
                    );
                })}
            </div>

            {explanations && explanations.length > 0 && (
                <div className="mt-4 pt-4 border-t border-purple-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Feature Importance</h4>
                    <div className="space-y-2">
                        {explanations.map((exp, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <div className="flex-1">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-600">{exp.feature}</span>
                                        <span className="text-gray-800 font-medium">{(exp.impact * 100).toFixed(0)}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${exp.impact * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
}
