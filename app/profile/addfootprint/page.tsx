import AddFootprintForm from "@/components/profile/AddFootprintForm";

export default function AddPage() {
  return (
    <div className="max-w-2xl mx-auto p-8" dir="ltr">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Calculate New Footprint</h1>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <AddFootprintForm />
      </div>
    </div>
  );
}