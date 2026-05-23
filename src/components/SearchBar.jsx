const SearchBar = ({ query, onQueryChange, onSearch, loading }) => (
  <form
    onSubmit={(event) => {
      event.preventDefault();
      onSearch(query?.trim());
    }}
    className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 shadow-glow backdrop-blur"
  >
    <label className="flex items-center gap-3 text-slate-300">
      <span className="text-slate-400">Search</span>
      <input
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        type="search"
        placeholder="Search stocks, indicators, symbols..."
        className="w-full rounded-2xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500"
      />
      <button
        type="submit"
        className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
        disabled={loading}
      >
        {loading ? 'Searching...' : 'Go'}
      </button>
    </label>
  </form>
);

export default SearchBar;
