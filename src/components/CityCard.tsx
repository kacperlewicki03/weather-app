import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../store";
import { toggleFavorite } from "../store/favoritesSlice";
import "../styles/cityCard.css";

interface Props {
  name: string;
  temp?: number;
  time?: string;
  condition?: string;
  high?: number;
  low?: number;
}

const CityCard: FC<Props> = ({
  name,
  temp = 0,
  time = "-:-",
  condition = "-",
  high = 0,
  low = 0,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.cities);
  const isFavorite = favorites.includes(name);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleFavorite(name));
  };

  return (
    <div className="city-card" onClick={() => navigate(`/details/${name}`)}>
      <div className="city-left">
        <h3>{name}</h3>
        <span className="city-time">{time}</span>
        <span className="city-condition">{condition}</span>
      </div>
      <div className="city-right">
        <div className="city-temp">{temp}°</div>
        <div className="city-high-low">
          H: {high}° L: {low}°
        </div>
        <div
          className={`favorite-star ${isFavorite ? "gold" : "grey"}`}
          onClick={handleFavoriteClick}
        >
          ★
        </div>
      </div>
    </div>
  );
};

export default CityCard;
