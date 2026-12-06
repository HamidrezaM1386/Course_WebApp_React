import AppSkeleton from "./Skeleton";

const FavoriteCoursesSkeleton = ({ count = 5 }) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[700px] text-center">
        <thead className="bg-gray-gray100">
          <tr>
            {[70, 90, 90, 90, 90, 60, 50].map((width, index) => (
              <th key={index} className="px-3 py-4">
                <div className="flex justify-center">
                  <AppSkeleton width={width} height={16} />
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: count }, (_, index) => (
            <tr key={index}>
          
              <td className="px-3 py-4">
                <div className="flex justify-center">
                  <AppSkeleton width={48} height={48} borderRadius={8} />
                </div>
              </td>

              {[110, 90, 85, 80, 55].map((width, column) => (
                <td key={column} className="px-3 py-4">
                  <div className="flex justify-center">
                    <AppSkeleton width={width} height={15} />
                  </div>
                </td>
              ))}

           
              <td className="px-3 py-4">
                <div className="flex justify-center">
                  <AppSkeleton width={48} height={32} borderRadius={8} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FavoriteCoursesSkeleton;