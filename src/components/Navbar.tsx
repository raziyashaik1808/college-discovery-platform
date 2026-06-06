import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b"> 
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-600">
          CollegeHub
        </h1>

        <div className="flex gap-6 font-medium">
          <Link
  href="/"
  className="hover:text-blue-600 transition"
>
  Home
</Link>
  <Link
  href="/compare"
  className="hover:text-blue-600 transition"
>
 Compare
</Link>
  <Link
  href="/saved"
  className="hover:text-blue-600 transition"
>
 Saved  
</Link>
   </div>

      </div>
    </nav>
  );
}