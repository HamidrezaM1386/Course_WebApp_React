import AppSkeleton from "./Skeleton";

const FavoriteBlogsSkeleton = ({ count = 5 }) => {
  return (
    <div className="min-w-[580px]">
     
      <div className="grid grid-cols-[3.5rem_minmax(0,2fr)_repeat(3,minmax(0,1fr))] items-center bg-gray-gray100 text-center">
        {[60, 100, 80, 85, 75].map((width, index) => (
          <div key={index} className="flex justify-center px-3 py-4">
            <AppSkeleton width={width} height={16} />
          </div>
        ))}
      </div>

      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="grid grid-cols-[3.5rem_minmax(0,2fr)_repeat(3,minmax(0,1fr))] items-center text-center"
        >
          {[25, 130, 90, 85, 75].map((width, column) => (
            <div key={column} className="flex justify-center px-3 py-5">
              <AppSkeleton width={width} height={15} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default FavoriteBlogsSkeleton;