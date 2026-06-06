import Link from "next/link";
import { College } from "@/types/college";

interface Props {
  college: College;
}

export default function CollegeCard({
  college,
}: Props) {
  return (
    <Link href={`/college/${college.id}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

        <img
          src={college.image}
          alt={college.name}
          className="w-full h-52 object-cover"
        />

        <div className="p-5">
          <h2 className="text-xl font-bold mb-2">
            {college.name}
          </h2>

          <p>{college.location}</p>

          <p>
            Fees: ₹
            {college.fees.toLocaleString()}
          </p>

          <p>⭐ {college.rating}</p>

          <p>
            Placement: {college.placement}
          </p>
        </div>
      </div>
    </Link>
  );
}