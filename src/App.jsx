import { useState, useEffect } from "react";
import { fetchWeather } from "./utils/weatherApi";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import SearchBar from "./components/SearchBar";
import Skeleton from "./components/Skeleton";
import Toggle from "./components/Toggle";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [data, setData] = useState(null);
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = async (city) => {
    try {
      setLoading(true);
      const res = await fetchWeather(city);

      setData(res);
      localStorage.setItem("city", city);
      localStorage.setItem("weather", JSON.stringify(res));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("weather");
    const savedCity = localStorage.getItem("city");

    if (saved) {
      setData(JSON.parse(saved));
      setLoading(false);
      if (savedCity) loadWeather(savedCity);
    } else {
      loadWeather("Chennai");
    }
  }, []);

  return (
    <div className="app">
      <SearchBar onSearch={loadWeather} />
      <Toggle unit={unit} setUnit={setUnit} />

      {error && <p>{error}</p>}

      {loading && <Skeleton />}

      <AnimatePresence mode="wait">
        {!loading && data && (
          <motion.div
            key={data.city.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <WeatherCard data={data} unit={unit} />
            <Forecast data={data} unit={unit} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
