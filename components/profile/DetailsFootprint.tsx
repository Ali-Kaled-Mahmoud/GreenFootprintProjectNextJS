"use client";

interface DetailsModalProps {
  item: any;
  onClose: () => void;
}

export default function DetailsModal({ item, onClose }: DetailsModalProps) {
  const suggestions = JSON.parse(item.suggestions.replace(/'/g, '"'));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200" dir="ltr">
        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Footprint Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-between items-center bg-green-50 p-4 rounded-xl">
            <span className="text-gray-600 font-medium">Total Emission:</span>
            <span className="text-2xl font-black text-green-700">
              {parseFloat(item.calculated_footprint).toFixed(2)} <small className="text-sm">kg CO2</small>
            </span>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              🌱 Suggestions for Improvement
            </h3>
            <ul className="space-y-3">
              {suggestions.map((sug: string, index: number) => (
                <li key={index} className="flex gap-3 text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500">
                  <span className="text-blue-500 font-bold">{index + 1}.</span>
                  {sug}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-xs text-gray-400 text-right">
            Calculation Date: {new Date(item.calculation_date).toLocaleString("en-US")}
          </div>
        </div>

        <div className="p-4 bg-gray-50 text-center">
          <button
            onClick={onClose}
            className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition w-full"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}