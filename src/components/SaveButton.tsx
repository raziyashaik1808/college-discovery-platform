"use client";

import { useCollegeStore } from "@/store/collegeStore";

export default function SaveButton({
  collegeId,
}: {
  collegeId: number;
}) {
  const {
    saved,
    addCollege,
    removeCollege,
  } = useCollegeStore();

  const isSaved = saved.includes(collegeId);

  const handleClick = () => {
    if (isSaved) {
      removeCollege(collegeId);
    } else {
      addCollege(collegeId);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`px-6 py-3 rounded-xl font-semibold shadow transition text-white ${
        isSaved
          ? "bg-red-500 hover:bg-red-600"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {isSaved ? " Unsave College" : " Save College"}
    </button>
  );
}