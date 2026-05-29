function FilterSidebar({ selectedLocation, setSelectedLocation }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">

      <h2 className="text-xl font-bold mb-4">
        Filters
      </h2>

      <select
        value={selectedLocation}
        onChange={(e) => setSelectedLocation(e.target.value)}
        className="w-full border p-3 rounded-lg"
      >
        <option value="">All Locations</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Warangal">Warangal</option>
        <option value="Vijayawada">Vijayawada</option>
        <option value="Visakhapatnam">Visakhapatnam</option>
        <option value="Tirupati">Tirupati</option>
        
      </select>

    </div>
  );
}

export default FilterSidebar;