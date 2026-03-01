export default function Forecast({ data, unit }) {
  const daily = data.list.filter(item =>
    item.dt_txt.includes("12:00:00")
  ).slice(0, 5);

  return (
    <div className="forecast">
      {daily.map(day => {
        const temp =
          unit === "C"
            ? Math.round(day.main.temp)
            : Math.round((day.main.temp * 9) / 5 + 32);

        return (
          <div key={day.dt} className="forecast-item">
            <p>{new Date(day.dt_txt).toLocaleDateString()}</p>
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
              alt=""
            />
            <p>{temp}°{unit}</p>
          </div>
        );
      })}
    </div>
  );
}
