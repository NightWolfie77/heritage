import { createSlice } from "@reduxjs/toolkit";
// {profileName:""}
export const UserPoliciesSlice = createSlice({
  name: "Policies",
  initialState: {
    AllPolicies: [],
  },

  reducers: {
    setAllPolicies: (state, action) => {
      state.AllPolicies = action.payload;
    },
  },
});

export const selectAllPolicies = (state) => state.Policies.AllPolicies;

export const { setAllPolicies } = UserPoliciesSlice.actions;
export default UserPoliciesSlice.reducer;
