function FilterControls({
  categories,
  onSearch,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <div className="row mb-4 align-items-center justify-content-center">
      <div className="col-md-2 col-sm-4">
        <select
          className="form-select"
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option value={category.cid} key={category.cid}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-6 col-sm-4">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Search products..."
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="col-md-2 col-sm-4">
        <select
          className="form-select"
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="asc">Sort by ascending</option>
          <option value="desc">Sort by descending</option>
        </select>
      </div>
    </div>
  );
}
export default FilterControls;
