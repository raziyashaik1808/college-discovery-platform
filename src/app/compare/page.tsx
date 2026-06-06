"use client";

import { useState } from "react";
import { colleges } from "@/data/colleges";

export default function ComparePage() {
  const [college1, setCollege1] = useState("");
  const [college2, setCollege2] = useState("");

  const c1 = colleges.find(
    (c) => c.id === Number(college1)
  );

  const c2 = colleges.find(
    (c) => c.id === Number(college2)
  );

  const getWinner = () => {
    if (!c1 || !c2) return null;

    const p1 = parseInt(c1.placement);
    const p2 = parseInt(c2.placement);

    return p1 > p2 ? c1 : c2;
  };

  const winner = getWinner();

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-5xl font-bold text-center mb-10">
        Compare Colleges
      </h1>

      <div className="flex justify-center gap-4 mb-10">

        <select
          value={college1}
          onChange={(e) =>
            setCollege1(e.target.value)
          }
          className="border p-3 rounded-xl bg-white shadow"
        >
          <option value="">
            Select College
          </option>

          {colleges.map((college) => (
            <option
              key={college.id}
              value={college.id}
            >
              {college.name}
            </option>
          ))}
        </select>

        <select
          value={college2}
          onChange={(e) =>
            setCollege2(e.target.value)
          }
          className="border p-3 rounded-xl bg-white shadow"
        >
          <option value="">
            Select College
          </option>

          {colleges.map((college) => (
            <option
              key={college.id}
              value={college.id}
            >
              {college.name}
            </option>
          ))}
        </select>

      </div>

      {c1 && c2 && (
        <>
          {/* College Cards */}

          <div className="grid md:grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-2xl shadow p-4">
              <img
                src={c1.image}
                alt={c1.name}
                className="w-full h-56 object-cover rounded-xl"
              />

              <h2 className="text-2xl font-bold mt-4">
                {c1.name}
              </h2>

              <p className="text-gray-500">
                {c1.location}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow p-4">
              <img
                src={c2.image}
                alt={c2.name}
                className="w-full h-56 object-cover rounded-xl"
              />

              <h2 className="text-2xl font-bold mt-4">
                {c2.name}
              </h2>

              <p className="text-gray-500">
                {c2.location}
              </p>
            </div>

          </div>

          {/* Comparison Table */}

          <div className="bg-white rounded-2xl shadow overflow-hidden">

            <table className="w-full">

              <tbody>

                <tr>
                  <td className="border p-4 font-bold">
                    Name
                  </td>

                  <td className="border p-4">
                    {c1.name}
                  </td>

                  <td className="border p-4">
                    {c2.name}
                  </td>
                </tr>

                <tr>
                  <td className="border p-4 font-bold">
                    Location
                  </td>

                  <td className="border p-4">
                    {c1.location}
                  </td>

                  <td className="border p-4">
                    {c2.location}
                  </td>
                </tr>

                <tr>
                  <td className="border p-4 font-bold">
                    Fees
                  </td>

                  <td className="border p-4">
                    ₹{c1.fees.toLocaleString()}
                  </td>

                  <td className="border p-4">
                    ₹{c2.fees.toLocaleString()}
                  </td>
                </tr>

                <tr>
                  <td className="border p-4 font-bold">
                    Rating
                  </td>

                  <td className="border p-4">
                    ⭐ {c1.rating}
                  </td>

                  <td className="border p-4">
                    ⭐ {c2.rating}
                  </td>
                </tr>

                <tr>
                  <td className="border p-4 font-bold">
                    Placement
                  </td>

                  <td className="border p-4">
                    {c1.placement}
                  </td>

                  <td className="border p-4">
                    {c2.placement}
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

          {/* Winner Section */}

          {winner && (
            <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6">

              <h2 className="text-2xl font-bold text-green-700 mb-3">
                🏆 Recommended College
              </h2>

              <p className="text-lg">
                Based on placement statistics,
                <span className="font-bold">
                  {" "}
                  {winner.name}
                </span>
                {" "}appears to be the better choice.
              </p>

              <p className="mt-3">
                Placement: {winner.placement}
              </p>

              <p>
                Rating: {winner.rating}
              </p>

            </div>
          )}

        </>
      )}
    </div>
  );
}