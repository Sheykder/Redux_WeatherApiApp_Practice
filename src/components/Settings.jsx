import { useDispatch, useSelector } from 'react-redux';
import { setTextColor, setBackgroundColor, setFavoriteCity } from '../store/settingsSlice';
import { useState } from 'react';

export default function Settings() {
  const dispatch = useDispatch();
  const { textColor, backgroundColor, favoriteCity } = useSelector((s) => s.settings);
  const [fav, setFav] = useState(favoriteCity);

  const handleTextColor = (e) => {
    dispatch(setTextColor(e.target.value));
  };
  const handleBgColor = (e) => {
    dispatch(setBackgroundColor(e.target.value));
  };
  const handleFavSubmit = (e) => {
    e.preventDefault();
    dispatch(setFavoriteCity(fav));
  };

  return (
    <div className="settings">
      <h3>Settings</h3>
      <div>
        <label>
          Text color: <input type="color" value={textColor} onChange={handleTextColor} />
        </label>
      </div>
      <div>
        <label>
          Background: <input type="color" value={backgroundColor} onChange={handleBgColor} />
        </label>
      </div>
      <form onSubmit={handleFavSubmit}>
        <label>
          Favorite city: <input value={fav} onChange={(e) => setFav(e.target.value)} />
        </label>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
