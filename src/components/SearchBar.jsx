const SearchBar = () => (
  <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 shadow-glow backdrop-blur">
    <label className="flex items-center gap-3 text-slate-300">
      <span className="text-slate-400">Search</span>
      <input
        type="search"
        placeholder="Search stocks, indicators, symbols..."
        className="w-full rounded-2xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500"
      />
    </label>
  </div>
);

export default SearchBar;
