export default function WeatherCard({ data, unit }) {
  const current = data.list[0];

  const temp =
    unit === "C"
      ? Math.round(current.main.temp)
      : Math.round((current.main.temp * 9) / 5 + 32);

  return (
    <div className="card">
      <h2>{data.city.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
        alt=""
      />

      <div className="temp">{temp}°{unit}</div>
      <p>{current.weather[0].description}</p>
    </div>
  );
}
