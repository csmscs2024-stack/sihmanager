import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export default function ProductionChart({ data, forecasts = [] }) {
    // Combine historical and forecast data
    const combinedData = [
        ...data.map(d => ({
            time: new Date(d.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            actual: d.hydrogenKg,
            timestamp: d.timestamp,
        })),
        ...forecasts.map(f => ({
            time: f.timestamp,
            forecast: f.predictedKg,
            p10: f.p10,
            p90: f.p90,
            timestamp: f.timestamp,
        }))
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-lg p-6"
        >
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Production Timeline</h3>
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={combinedData}>
                    <defs>
                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                        dataKey="time"
                        stroke="#6b7280"
                        style={{ fontSize: '12px' }}
                    />
                    <YAxis
                        stroke="#6b7280"
                        style={{ fontSize: '12px' }}
                        label={{ value: 'Hydrogen (kg)', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                        }}
                    />
                    <Legend />
                    <Area
                        type="monotone"
                        dataKey="actual"
                        stroke="#3b82f6"
                        fillOpacity={1}
                        fill="url(#colorActual)"
                        name="Actual Production"
                    />
                    <Area
                        type="monotone"
                        dataKey="forecast"
                        stroke="#10b981"
                        fillOpacity={1}
                        fill="url(#colorForecast)"
                        strokeDasharray="5 5"
                        name="Forecast"
                    />
                    {forecasts.length > 0 && (
                        <>
                            <Area
                                type="monotone"
                                dataKey="p90"
                                stroke="#d1fae5"
                                fill="none"
                                strokeDasharray="2 2"
                                name="P90"
                            />
                            <Area
                                type="monotone"
                                dataKey="p10"
                                stroke="#d1fae5"
                                fill="none"
                                strokeDasharray="2 2"
                                name="P10"
                            />
                        </>
                    )}
                </AreaChart>
            </ResponsiveContainer>
        </motion.div>
    );
}
