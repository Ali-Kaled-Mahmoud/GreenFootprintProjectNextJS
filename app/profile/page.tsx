import { cookies } from "next/headers";
import Link from "next/link";
import FootprintTable from "./FootprintTable";

async function getMyData() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${baseUrl}/carbonfootprints`, {
    headers: { "Authorization": `Token ${token}` },
    cache: "no-store",
  });
  return res.ok ? res.json() : [];
}

export default async function DashboardPage() {
  const data = await getMyData();

  return (
    <div className="max-w-6xl mx-auto p-8" dir="ltr">
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl font-bold mb-6 text-gray-800">Carbon Footprint Records</h1>

        <Link
          href="/profile/addfootprint"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
        >
          <span>+ Add New Footprint</span>
        </Link>
      </div>
      <FootprintTable data={data} />

      {data.length === 0 && (
        <div className="p-20 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400 text-lg italic">No footprint history available.</p>
        </div>
      )}
    </div>
  );

}