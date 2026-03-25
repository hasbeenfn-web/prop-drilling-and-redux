import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: { name: "Farhana" },
  reducers: {},
});

export default userSlice.reducer;