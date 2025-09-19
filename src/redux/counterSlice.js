import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const asyncIncrement = createAsyncThunk(
  'counter/asyncIncrement',
  async () => {
    return new Promise((resolve) =>
      setTimeout(() => resolve(5), 1000)
    );
  }
);

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0, status: 'idle' },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    reset: (state) => { state.value = 0; },
    incrementByAmount: (state, action) => { state.value += action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(asyncIncrement.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(asyncIncrement.fulfilled, (state, action) => {
        state.status = 'idle';
        state.value += action.payload;
      });
  },
});

export const { increment, decrement, reset, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;
