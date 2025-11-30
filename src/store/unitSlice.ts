import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { loadState, saveState } from "./localStorage";

export type Unit = "C" | "F" | "K";

interface UnitState {
  unit: Unit;
}

const initialState: UnitState = loadState<UnitState>("unit") || {
  unit: "C",
};

const unitSlice = createSlice({
  name: "unit",
  initialState,
  reducers: {
    setUnit: (state, action: PayloadAction<Unit>) => {
      state.unit = action.payload;
      saveState("unit", state);
    },
  },
});

export const { setUnit } = unitSlice.actions;
export default unitSlice.reducer;
