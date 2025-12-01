import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProductionData = createAsyncThunk(
    'production/fetchData',
    async () => {
        // TODO: Replace with actual API call
        return [
            { hydrogenKg: 100, efficiency: 80, timestamp: new Date().toISOString() }
        ];
    }
);

const initialState = {
    data: [],
    loading: false,
    error: null,
};

const productionSlice = createSlice({
    name: 'production',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProductionData.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProductionData.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchProductionData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default productionSlice.reducer;
