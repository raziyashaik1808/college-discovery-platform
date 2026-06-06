import Link from "next/link";
import { colleges } from "@/data/colleges";
import SaveButton from "@/components/SaveButton";

export default async function CollegeDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const college = colleges.find(
    (c) => c.id === Number(id)
  );

  if (!college) {
    return <h1>College not found</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

    

      {/* Hero Section */}

      <div className="relative">

        <img
          src={college.image}
          alt={college.name}
          className="w-full h-96 object-cover rounded-3xl"
        />

        <div className="absolute inset-0 bg-black/40 rounded-3xl"></div>

        <div className="absolute bottom-8 left-8 text-white">
          <h1 className="text-5xl font-bold">
            {college.name}
          </h1>

          <p className="text-xl mt-2">
            📍 {college.location}
          </p>
        </div>

      </div>

      {/* Overview */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <h2 className="text-2xl font-bold mb-3">
          Overview
        </h2>

        <p className="text-gray-700">
          {college.overview}
        </p>

      </div>

      {/* Stats Cards */}

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white shadow rounded-2xl p-6 text-center">

          <h2 className="text-3xl font-bold text-yellow-500">
            ⭐ {college.rating}
          </h2>

          <p className="text-gray-600">
            College Rating
          </p>

        </div>

        <div className="bg-white shadow rounded-2xl p-6 text-center">

          <h2 className="text-3xl font-bold text-green-600">
            ₹{college.fees.toLocaleString()}
          </h2>

          <p className="text-gray-600">
            Annual Fees
          </p>

        </div>

        <div className="bg-white shadow rounded-2xl p-6 text-center">

          <h2 className="text-3xl font-bold text-blue-600">
            {college.placement}
          </h2>

          <p className="text-gray-600">
            Average Package
          </p>

        </div>

      </div>

      {/* Save Button */}

      <div className="mt-8">
        <SaveButton collegeId={college.id} />
      </div>

      {/* Highlights */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Highlights
        </h2>

        <ul className="space-y-3">
          <li>✅ Excellent Placement Record</li>
          <li>✅ Industry Collaborations</li>
          <li>✅ Modern Campus Facilities</li>
          <li>✅ Strong Academic Reputation</li>
        </ul>

      </div>

      {/* Courses */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <h2 className="text-2xl font-bold mb-4">
          Courses Offered
        </h2>

        <div className="flex flex-wrap gap-3">

          {college.courses.map((course) => (
            <span
              key={course}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium"
            >
              {course}
            </span>
          ))}

        </div>

      </div>

      

      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mt-8">

        <h2 className="text-xl font-bold mb-3 text-green-700">
          📈 Placement Insight
        </h2>

        <p>
          Students from <strong>{college.name}</strong> receive
          an average package of <strong>{college.placement}</strong>,
          making it one of the stronger institutions in this dataset.
        </p>

      </div>

    </div>
  );
}