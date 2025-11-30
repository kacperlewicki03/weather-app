import { type FC } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../store";
import { setUnit, type Unit } from "../store/unitSlice";
import "../styles/unitSwitcher.css";

const UnitSwitcher: FC = () => {
  const unit = useSelector((state: RootState) => state.unit.unit);
  const dispatch = useDispatch();

  const units: Unit[] = ["C", "F", "K"];

  return (
    <div className="unit-switcher">
      {units.map((u) => (
        <button
          key={u}
          className={`unit-btn ${unit === u ? "active" : ""}`}
          onClick={() => dispatch(setUnit(u))}
        >
          °{u}
        </button>
      ))}
    </div>
  );
};

export default UnitSwitcher;
