"use client";

import { useState } from "react";
import CollegeCard from "@/components/CollegeCard";
import { colleges } from "@/data/colleges";

export default function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [minRating, setMinRating] = useState("");
  const [sortBy, setSortBy] = useState("");

  const filtered = colleges
    .filter(
      (college) =>
        college.name
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        college.location
          .toLowerCase()
          .includes(location.toLowerCase()) &&
        (minRating === "" ||
          college.rating >= Number(minRating))
    )
    .sort((a, b) => {
      if (sortBy === "highRating")
        return b.rating - a.rating;

      if (sortBy === "lowRating")
        return a.rating - b.rating;

      if (sortBy === "highFees")
        return b.fees - a.fees;

      if (sortBy === "lowFees")
        return a.fees - b.fees;

      return 0;
    });

  return (
    <main className="max-w-7xl mx-auto p-6">

      {/* Hero Section */}

      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold mb-4">
          Find Your Dream College
        </h1>

        <p className="text-gray-600 text-lg">
          Compare colleges, explore placements,
          and make informed decisions.
        </p>
      </div>

      {/* Stats Section */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-3xl font-bold">
            {colleges.length}+
          </h2>
          <p>Top Colleges</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-3xl font-bold">
            50+
          </h2>
          <p>Courses Available</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-3xl font-bold">
            34 LPA
          </h2>
          <p>Highest Placement</p>
        </div>

      </div>

      {/* Filters */}

      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Search colleges..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border p-3 rounded-xl flex-1 bg-white"
        />

        <input
          type="text"
          placeholder="Location..."
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          className="border p-3 rounded-xl bg-white"
        />

        <select
          value={minRating}
          onChange={(e) =>
            setMinRating(e.target.value)
          }
          className="border p-3 rounded-xl bg-white"
        >
          <option value="">
            Minimum Rating
          </option>

          <option value="4">
            4+
          </option>

          <option value="4.5">
            4.5+
          </option>

          <option value="4.8">
            4.8+
          </option>
        </select>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
          className="border p-3 rounded-xl bg-white"
        >
          <option value="">
            Sort By
          </option>

          <option value="highRating">
            Highest Rating
          </option>

          <option value="lowRating">
            Lowest Rating
          </option>

          <option value="highFees">
            Highest Fees
          </option>

          <option value="lowFees">
            Lowest Fees
          </option>
        </select>

      </div>

      {/* Results */}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center shadow">
          <h2 className="text-xl font-semibold">
            No colleges found
          </h2>

          <p className="text-gray-500 mt-2">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
            />
          ))}
        </div>
      )}

    </main>
  );
}