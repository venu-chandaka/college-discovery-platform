function SearchBar({ search, setSearch }) {
  return (
    <div className="w-80 mb-6 justify-self-center md:justify-self-start bag-4">
      <input
        type="text"
        placeholder="Search colleges..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default SearchBar;
