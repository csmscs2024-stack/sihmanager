import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { RefreshCw, TrendingUp, DollarSign, Zap, Activity } from 'lucide-react';
import Layout from '../components/Layout';
import KPICard from '../components/KPICard';
import ProductionChart from '../components/ProductionChart';
import FinanceChart from '../components/FinanceChart';
import MLInsights from '../components/MLInsights';
import { fetchProductionData } from '../features/production/productionSlice';
import { fetchFinanceData } from '../features/finance/financeSlice';
import { fetchForecast } from '../features/ml/mlSlice';

const Dashboard = () => {
    const dispatch = useDispatch();

    const { data: productionData, loading: prodLoading } = useSelector(state => state.production);
    const { summary: financeSummary, history: financeHistory, loading: finLoading } = useSelector(state => state.finance);
    const { forecasts, metrics, explanations, loading: mlLoading, error: mlError, source: mlSource } = useSelector(state => state.ml);

    useEffect(() => {
        // Fetch all data on mount
        dispatch(fetchProductionData());
        dispatch(fetchFinanceData());
        dispatch(fetchForecast(7)); // 7 day forecast
    }, [dispatch]);

    const handleRefreshForecast = () => {
        dispatch(fetchForecast(7));
    };

    // Calculate KPIs
    const todayProduction = productionData.length > 0
        ? productionData[productionData.length - 1].hydrogenKg
        : 0;

    const avgEfficiency = productionData.length > 0
        ? (productionData.reduce((sum, d) => sum + (d.efficiency || 0), 0) / productionData.length * 100)
        : 0;

    const loading = prodLoading || finLoading;

    if (loading) {
        return (
            <Layout>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading Dashboard...</p>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            {/* Header */}
            <div className="mb-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Analytics Dashboard</h1>
                        <p className="text-gray-600 mt-1">Real-time production and financial insights</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleRefreshForecast}
                        disabled={mlLoading}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <RefreshCw className={mlLoading ? 'animate-spin' : ''} size={18} />
                        Refresh Forecast
                    </motion.button>
                </div>
            </div>

            {/* KPI Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <KPICard
                        title="Production Today"
                        value={todayProduction.toFixed(1)}
                        unit="kg H₂"
                        icon={<Activity className="text-blue-600" size={24} />}
                        trend="up"
                        delta={5.2}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                >
                    <KPICard
                        title="Revenue (MTD)"
                        value={`$${(financeSummary.revenue / 1000).toFixed(1)}k`}
                        icon={<DollarSign className="text-green-600" size={24} />}
                        trend="up"
                        delta={8.3}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                >
                    <KPICard
                        title="Net Profit"
                        value={`$${(financeSummary.profit / 1000).toFixed(1)}k`}
                        icon={<TrendingUp className="text-purple-600" size={24} />}
                        trend="up"
                        delta={12.1}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                >
                    <KPICard
                        title="Avg Efficiency"
                        value={`${avgEfficiency.toFixed(1)}%`}
                        icon={<Zap className="text-yellow-600" size={24} />}
                        trend="flat"
                        delta={0.5}
                    />
                </motion.div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                    <ProductionChart data={productionData} forecasts={forecasts} />
                </div>
                <div>
                    <MLInsights
                        forecasts={forecasts}
                        metrics={metrics}
                        explanations={explanations}
                        loading={mlLoading}
                        error={mlError}
                        source={mlSource}
                    />
                </div>
            </div>

            {/* Finance Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FinanceChart data={financeHistory} />

                {/* Summary Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-white rounded-lg shadow-lg p-6"
                >
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Financial Summary</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                            <span className="text-gray-700 font-medium">Total Revenue</span>
                            <span className="text-2xl font-bold text-green-600">
                                ${(financeSummary.revenue / 1000).toFixed(1)}k
                            </span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
                            <span className="text-gray-700 font-medium">Total Expenses</span>
                            <span className="text-2xl font-bold text-red-600">
                                ${(financeSummary.expenses / 1000).toFixed(1)}k
                            </span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                            <span className="text-gray-700 font-medium">Net Profit</span>
                            <span className="text-2xl font-bold text-blue-600">
                                ${(financeSummary.profit / 1000).toFixed(1)}k
                            </span>
                        </div>
                        <div className="pt-4 border-t border-gray-200">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 text-sm">Profit Margin</span>
                                <span className="text-lg font-semibold text-gray-800">
                                    {((financeSummary.profit / financeSummary.revenue) * 100).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Layout>
    );
};

export default Dashboard;
