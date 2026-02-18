const SkeletonLoader = () => {
  return (
    <div className="flex-shrink-0 w-40 md:w-48">
      <div className="relative rounded-lg overflow-hidden shadow-lg">
        {/* Image Skeleton */}
        <div className="w-full h-64 md:h-72 bg-gray-800 animate-pulse" />
        
        {/* Info Skeleton */}
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent p-4 flex flex-col justify-end">
          <div className="space-y-2">
            <div className="h-4 bg-gray-700 rounded w-3/4 animate-pulse" />
            <div className="h-3 bg-gray-700 rounded w-1/2 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
