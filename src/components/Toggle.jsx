export default function Toggle({ unit, setUnit }) {
  return (
    <div className="toggle">
      <div className="toggle-wrapper">
        <button
          className={unit === "C" ? "active" : ""}
          onClick={() => setUnit("C")}
        >
          °C
        </button>
        <button
          className={unit === "F" ? "active" : ""}
          onClick={() => setUnit("F")}
        >
          °F
        </button>
      </div>
    </div>
  );
}