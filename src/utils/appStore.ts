import { configureStore } from "@reduxjs/toolkit";
import recipeReducer from "./recipeSlice";

const appStore = configureStore({
  reducer: {
    recipes: recipeReducer,
  },
});

export default appStore;

export type RootState = ReturnType<typeof appStore.getState>;