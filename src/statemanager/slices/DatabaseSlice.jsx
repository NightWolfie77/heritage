import { createSlice } from "@reduxjs/toolkit";
// {profileName:""}
export const DatabaseSlice = createSlice({
  name: "Database",
  initialState: {
    allUsers: [],
    appResources: {},
  },

  reducers: {
    setAllUsers: (state, action) => {
      state.allUsers = action.payload;
    },
    setAppResources: (state, action) => {
      state.appResources = action.payload;
    },
  },
});

export const selectAllUsers = (state) => state.Database.allUsers;
export const selectAppResources = (state) => state.Database.appResources;

export const { setAllUsers, setAppResources } = DatabaseSlice.actions;
export default DatabaseSlice.reducer;
