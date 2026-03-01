export default function SearchBar({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const city = e.target.city.value.trim();
    if (city) onSearch(city);
    e.target.reset();
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        name="city"
        placeholder="Search city..."
        autoComplete="off"
      />
      <button type="submit">Search</button>
    </form>
  );
}