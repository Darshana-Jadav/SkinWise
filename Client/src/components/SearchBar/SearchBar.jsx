import "./SearchBar.css";

function SearchBar() {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search acne, pigmentation, niacinamide..."
      />

      <button>
        Search
      </button>
    </div>
  );
}

export default SearchBar;