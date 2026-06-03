import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  agents: [],
  leads: [],
  tickets: [],
  analytics: {},
  loading: false,
  error: null,
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setAgents: (state, action) => {
      state.agents = action.payload;
    },
    setLeads: (state, action) => {
      state.leads = action.payload;
    },
    setTickets: (state, action) => {
      state.tickets = action.payload;
    },
    setAnalytics: (state, action) => {
      state.analytics = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setAgents,
  setLeads,
  setTickets,
  setAnalytics,
  setLoading,
  setError,
} = dataSlice.actions;

export default dataSlice.reducer;
