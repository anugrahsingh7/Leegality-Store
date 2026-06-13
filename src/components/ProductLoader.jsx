"use client";

export default function ProductLoader() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 relative"
          >
            <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 aspect-square relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/40 to-transparent -translate-x-full animate-[shimmer_1.2s_linear_infinite]" />
            </div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/40 to-transparent -translate-x-full animate-[shimmer_1.2s_linear_infinite]" />
              </div>
              <div className="h-4 bg-gray-200 rounded w-1/2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/40 to-transparent -translate-x-full animate-[shimmer_1.2s_linear_infinite]" />
              </div>
              <div className="h-6 bg-gray-200 rounded w-1/3 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/40 to-transparent -translate-x-full animate-[shimmer_1.2s_linear_infinite]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
