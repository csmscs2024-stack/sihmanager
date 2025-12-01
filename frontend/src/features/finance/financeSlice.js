import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchFinanceData = createAsyncThunk(
    'finance/fetchData',
    async () => {
        // TODO: Replace with actual API call
        return {
            summary: { revenue: 50000, expenses: 30000, profit: 20000 },
            history: []
        };
    }
);

const initialState = {
    summary: { revenue: 0, expenses: 0, profit: 0 },
    history: [],
    loading: false,
    error: null,
};

const financeSlice = createSlice({
    name: 'finance',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFinanceData.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchFinanceData.fulfilled, (state, action) => {
                state.loading = false;
                state.summary = action.payload.summary;
                state.history = action.payload.history;
            })
            .addCase(fetchFinanceData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default financeSlice.reducer;
