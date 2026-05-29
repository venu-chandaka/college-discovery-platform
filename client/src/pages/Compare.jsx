import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCompare } from "../context/useCompare";

function Compare() {
  const { compareItems, removeFromCompare } = useCompare();

  if (compareItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="p-10 text-center">
          <h1 className="text-3xl font-bold">No Colleges Selected</h1>

          <p className="text-gray-600 mt-4">Add colleges to compare.</p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-blue-500 px-4 py-2 text-white"
          >
            Browse Colleges
          </Link>
    
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-6 overflow-x-auto">
        <h1 className="text-4xl font-bold mb-8">Compare Colleges</h1>

        <table className="w-full bg-white rounded-2xl shadow-md overflow-hidden">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="p-4 text-left">Feature</th>

              {compareItems.map((college) => (
                <th key={college._id} className="p-4 text-left">
                  {college.name}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-4 font-bold">Location</td>

              {compareItems.map((college) => (
                <td key={college._id} className="p-4">
                  {college.location}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-bold">Fees</td>

              {compareItems.map((college) => (
                <td key={college._id} className="p-4">
                  Rs. {college.fees}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-bold">Rating</td>

              {compareItems.map((college) => (
                <td key={college._id} className="p-4">
                  {college.rating}
                </td>
              ))}
            </tr>

            <tr className="border-b">
              <td className="p-4 font-bold">Placements</td>

              {compareItems.map((college) => (
                <td key={college._id} className="p-4">
                  {college.placements}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-bold">Action</td>

              {compareItems.map((college) => (
                <td key={college._id} className="p-4">
                  <button
                    onClick={() => removeFromCompare(college._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Remove
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Compare;
