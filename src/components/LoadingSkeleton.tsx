export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(10)].map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md p-6 border border-gray-200 animate-pulse"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <div className="h-5 bg-gray-300 rounded w-24 mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-16"></div>
              </div>
            </div>
            <div className="h-6 bg-gray-300 rounded w-8"></div>
          </div>

          <div className="mb-3">
            <div className="h-8 bg-gray-300 rounded w-32 mb-2"></div>
            <div className="h-5 bg-gray-300 rounded w-20"></div>
          </div>

          <div className="h-10 bg-gray-300 rounded mb-4"></div>

          <div className="pt-4 border-t border-gray-200">
            <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
}


