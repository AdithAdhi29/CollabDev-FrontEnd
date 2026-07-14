import { createSlice } from "@reduxjs/toolkit";

const ConnectionSlice = createSlice({
  name: "connection",
  initialState: null,
  reducers: {
    addConnection: (state, action) => {
      return action.payload;
    },
  },
});

export const { addConnection } = ConnectionSlice.actions;

export default ConnectionSlice.reducer;
