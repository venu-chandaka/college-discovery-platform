import { useEffect, useState } from "react";

import CollegeCard from "../components/CollegeCard";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import Navbar from "../components/Navbar";

import { getColleges } from "../services/collegeService";

function Home() {

  const [colleges, setColleges] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedLocation, setSelectedLocation] =
    useState("");

  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);

  useEffect(() => {

    const fetchColleges = async () => {

      try {

        setLoading(true);

        const data = await getColleges(
          search,
          selectedLocation,
          page
        );

        setColleges(data.colleges);

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

    fetchColleges();

  }, [search, selectedLocation, page]);

  return (
    <div className="bg-background min-h-screen">

      <Navbar />
      <div className="bg-secondary text-white py-20 px-6 rounded-3xl mb-10">

  <h1 className="text-5xl font-bold mb-4">
    Discover Your Dream College
  </h1>

  <p className="text-xl text-gray-300">
    Search, Compare and Predict the Best Colleges for Your Future
  </p>

</div>
      <div className="p-6">

        <h1 className="text-4xl font-bold mb-6">
          College Discovery Platform
        </h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          <div>

            <FilterSidebar
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
            />

          </div>

          <div className="md:col-span-3">

            {loading ? (

              <h1 className="text-2xl">
                Loading...
              </h1>

            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {colleges.map((college) => (

                  <CollegeCard
                    key={college._id}
                    college={college}
                  />

                ))}

              </div>

            )}

            <div className="flex gap-4 mt-8">

              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="bg-secondary text-white px-4 py-2 rounded-lg disabled:opacity-50"
              >
                Previous
              </button>

              <button
                onClick={() => setPage(page + 1)}
                className="bg-primary text-white px-4 py-2 rounded-lg"
              >
                Next
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;
