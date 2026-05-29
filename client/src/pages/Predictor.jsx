import { useState } from "react";
import Navbar from "../components/Navbar";
import { predictColleges } from "../services/predictorService";
import { useAuth } from "../context/AuthContext";

function Predictor() {
  
  const [exam, setExam] = useState("EAMCET");

  const [rank, setRank] = useState("");
  const { user } = useAuth();

  const [results, setResults] = useState([]);
  if (!user) {

  return (

    <div className="p-10 text-center">

      <h1 className="text-3xl font-bold">
        Please Login to Use Predictor
      </h1>

    </div>

  );
}
  const handlePredict = async () => {
  
  try {

    const data = await predictColleges(
      exam,
      rank
    );

    setResults(data.colleges);

  } catch (error) {

    console.log(error);
  }
};

  return (
    <div className="bg-background min-h-screen">

      <Navbar />

      <div className="max-w-5xl mx-auto p-6">

        <h1 className="text-4xl font-bold mb-8">
          College Predictor
        </h1>

        <div className="bg-white p-6 rounded-2xl shadow-md">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className="block mb-2 font-semibold">
                Select Exam
              </label>

              <select
                value={exam}
                onChange={(e) =>
                  setExam(e.target.value)
                }
                className="w-full border p-3 rounded-lg"
              >
                <option>EAMCET</option>
                <option>JEE Main</option>
                <option>TS EAMCET</option>
              </select>

            </div>

            <div>

              <label className="block mb-2 font-semibold">
                Enter Rank
              </label>

              <input
                type="number"
                placeholder="Enter your rank"
                value={rank}
                onChange={(e) =>
                  setRank(e.target.value)
                }
                className="w-full border p-3 rounded-lg"
              />

            </div>

          </div>

          <button
            onClick={handlePredict}
            className="bg-primary text-white px-6 py-3 rounded-lg mt-6"
          >
            Predict Colleges
          </button>

        </div>

        {results.length > 0 && (

          <div className="mt-10">

            <h2 className="text-3xl font-bold mb-6">
              Recommended Colleges
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {results.map((college) => (

                <div
                  key={college._id}
                  className="bg-white p-6 rounded-2xl shadow-md"
                >

                  <h2 className="text-2xl font-bold">
                    {college.name}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    📍 {college.location}
                  </p>

                  <p className="mt-2">
                    Fees: ₹{college.fees}
                  </p>

                  <p className="text-yellow-500">
                    ⭐ {college.rating}
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Predictor;