import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchForecast = createAsyncThunk(
    'ml/fetchForecast',
    async (days) => {
        try {
            const response = await fetch('http://localhost:8001/api/ml/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    horizonDays: days,
                    model: 'production_forecast_v1'
                }),
            });

            if (!response.ok) {
                throw new Error('ML service unavailable');
            }

            const data = await response.json();
            return {
                forecasts: data.forecasts,
                metrics: data.metrics,
                explanations: data.explanations,
                source: 'ml_service'
            };
        } catch (error) {
            console.error('ML API Error:', error);
            // Fallback to mock data if ML service is unavailable
            return {
                forecasts: [],
                metrics: {},
                explanations: [],
                source: 'fallback'
            };
        }
    }
);

const initialState = {
    forecasts: [],
    metrics: {},
    explanations: [],
    loading: false,
    error: null,
    source: 'none',
};

const mlSlice = createSlice({
    name: 'ml',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchForecast.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchForecast.fulfilled, (state, action) => {
                state.loading = false;
                state.forecasts = action.payload.forecasts;
                state.metrics = action.payload.metrics;
                state.explanations = action.payload.explanations;
                state.source = action.payload.source;
            })
            .addCase(fetchForecast.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default mlSlice.reducer;
