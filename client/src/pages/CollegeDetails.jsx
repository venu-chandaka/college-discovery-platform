import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import { getCollegeById } from "../services/collegeService";

function CollegeDetails() {

  const { id } = useParams();

  const [college, setCollege] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchCollege = async () => {

      try {

        const data = await getCollegeById(id);

        setCollege(data.college);

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

    fetchCollege();

  }, [id]);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!college) {
    return <h1>College Not Found</h1>;
  }

  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      <div className="p-6">

        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-md overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585"
            alt={college.name}
            className="w-full h-80 object-cover"
          />

          <div className="p-8">

            <h1 className="text-4xl font-bold">
              {college.name}
            </h1>

            <p className="text-gray-600 mt-2 text-lg">
              📍 {college.location}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

  <div className="bg-blue-100 p-4 rounded-xl">
    <h2 className="font-bold text-xl">
      Fees
    </h2>

    <p className="mt-2 text-lg">
      ₹{college.fees}
    </p>
  </div>

  <div className="bg-yellow-100 p-4 rounded-xl">
    <h2 className="font-bold text-xl">
      Rating
    </h2>

    <p className="mt-2 text-lg">
      ⭐ {college.rating}
    </p>
  </div>

  <div className="bg-green-100 p-4 rounded-xl">
    <h2 className="font-bold text-xl">
      Placements
    </h2>

    <p className="mt-2 text-lg">
      {college.placements}
    </p>
  </div>

</div>

<div className="mt-10">

  <h2 className="text-2xl font-bold mb-4">
    Overview
  </h2>

  <p className="text-gray-700 leading-7">
    {college.overview}
  </p>

</div>

<div className="mt-10">

  <h2 className="text-2xl font-bold mb-4">
    Courses Offered
  </h2>

  <div className="flex flex-wrap gap-3">

    {college.courses.map((course, index) => (

      <span
        key={index}
        className="bg-gray-200 px-4 py-2 rounded-full"
      >
        {course}
      </span>

    ))}

  </div>

</div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default CollegeDetails;
