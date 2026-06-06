"use client";

import { colleges } from "@/data/colleges";
import { useCollegeStore } from "@/store/collegeStore";
import CollegeCard from "@/components/CollegeCard";

export default function SavedPage() {
  const { saved } = useCollegeStore();

  const savedColleges = colleges.filter((college) =>
    saved.includes(college.id)
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Saved Colleges
      </h1>

      {savedColleges.length === 0 ? (
        <p>No saved colleges.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {savedColleges.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
            />
          ))}
        </div>
      )}
    </div>
  );
}