import { configureStore } from '@reduxjs/toolkit';
import productionReducer from '../features/production/productionSlice';
import financeReducer from '../features/finance/financeSlice';
import mlReducer from '../features/ml/mlSlice';

export const store = configureStore({
  reducer: {
    production: productionReducer,
    finance: financeReducer,
    ml: mlReducer,
  },
});

