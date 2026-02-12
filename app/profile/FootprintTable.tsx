"use client";

import { useState } from "react";
import DeleteButton from "@/components/profile/DeleteButton";
import DetailsModal from "@/components/profile/DetailsFootprint";

export default function DashboardTable({ data }: { data: any[] }) {
  const [selectedItem, setSelectedItem] = useState<any>(null);

  return (
    <>
      <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Footprint</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-xs font-bold text-gray-500 text-center uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr 
                key={index+1} 
                className="hover:bg-blue-50 cursor-pointer transition"
                onClick={() => setSelectedItem(item)} 
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{index+1}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                  {parseFloat(item.calculated_footprint).toFixed(2)} kg
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(item.calculation_date).toLocaleDateString("en-US")}
                </td>
                <td className="px-6 py-4 text-center text-sm font-medium" onClick={(e) => e.stopPropagation()}>
                  
                  <DeleteButton id={item.footprint_id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedItem && (
        <DetailsModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </>
  );
}