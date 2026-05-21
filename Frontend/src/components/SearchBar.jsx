function SearchBar({ searchTerm, onSearchChange, resultCount, totalCount }) {
  return (
    <div className="mb-3">
      <label htmlFor="searchMedicine" className="form-label fw-semibold">
        Search Medicine by Name
      </label>
      <div className="input-group">
        <input
          type="text"
          id="searchMedicine"
          className="form-control"
          placeholder="Type medicine full name to filter..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search medicine by full name"
        />
        {searchTerm && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => onSearchChange('')}
          >
            Clear
          </button>
        )}
      </div>
      <small className="text-muted">
        {searchTerm.trim()
          ? `Showing ${resultCount} of ${totalCount} medicine(s) matching "${searchTerm}"`
          : `Showing all ${totalCount} medicine(s)`}
      </small>
    </div>
  );
}

export default SearchBar;
