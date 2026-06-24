import { createSlice } from "@reduxjs/toolkit";

const recipeSlice = createSlice({
  name: "recipes",
  initialState: [],
  reducers: {
    addRecipes: (_state, action) => {
      return action.payload;
    },
  },
});

export const { addRecipes } = recipeSlice.actions;

export default recipeSlice.reducer;