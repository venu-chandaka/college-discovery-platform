import { Link } from "react-router-dom";
import { useCompare } from "../context/useCompare";
import { useSaved } from "../context/SavedContext";

function CollegeCard({ college }) {
  const { compareItems, addToCompare } = useCompare();

  const isAdded = compareItems.some(
    (item) => item._id === college._id
  );

  const {
  savedColleges,
  saveCollege,
  removeCollege
} = useSaved();
 
  const isSaved =
  savedColleges.some(
    (item) => item._id === college._id
  );

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img
        src="https://images.unsplash.com/photo-1562774053-701939374585"
        alt={college.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{college.name}</h2>

        <p className="text-gray-600 mt-2">Location: {college.location}</p>

        <p className="mt-2 font-semibold">Fees: Rs. {college.fees}</p>

        <p className="text-yellow-500 font-medium">
          Rating: {college.rating}
        </p>

        <div className="flex gap-2 mt-4">
          <Link
            to={`/college/${college._id}`}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            View Details
          </Link>

          <button
            onClick={() => addToCompare(college)}
            disabled={isAdded}
            className={`px-4 py-2 rounded-lg text-white transition ${
              isAdded
                ? "bg-green-500 cursor-not-allowed"
                : "bg-gray-700 hover:bg-gray-900"
            }`}
          >
            {isAdded ? "Added" : "Compare"}
          </button>
          <button

  onClick={() =>

    isSaved
      ? removeCollege(college._id)
      : saveCollege(college)

  }

  className={`px-4 py-2 rounded-lg text-white

  ${
    isSaved
      ? "bg-red-500"
      : "bg-accent"
  }`}

>

  {isSaved ? "Remove" : "Save"}

</button>
        </div>
      </div>
    </div>
  );
}

export default CollegeCard;
