import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { loadState, saveState } from "./localStorage";

interface FavoritesState {
  cities: string[];
}

const initialState: FavoritesState = loadState<FavoritesState>("favorites") || {
  cities: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const city = action.payload;
      if (state.cities.includes(city)) {
        state.cities = state.cities.filter((c) => c !== city);
      } else {
        state.cities.push(city);
      }
      saveState("favorites", state);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
