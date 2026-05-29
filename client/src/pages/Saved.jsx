import Navbar from "../components/Navbar";

import CollegeCard from "../components/CollegeCard";

import { useSaved } from "../context/SavedContext";

function Saved() {

  const { savedColleges } =
    useSaved();

  return (

    <div className="bg-background min-h-screen">

      <Navbar />

      <div className="p-6">

        <h1 className="text-4xl font-bold mb-8">

          Saved Colleges

        </h1>

        {savedColleges.length === 0 ? (

          <h2 className="text-2xl">

            No Saved Colleges

          </h2>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {savedColleges.map(
              (college) => (

                <CollegeCard
                  key={college._id}
                  college={college}
                />

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default Saved;