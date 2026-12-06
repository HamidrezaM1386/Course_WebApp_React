import AppSkeleton from "./Skeleton";

const DashboardHomeSkeleton = () => {
  return (
    <div className="flex w-full flex-col items-center">
   
      <AppSkeleton circle width={110} height={110} />

     
      <div className="mt-6 mb-6">
        <AppSkeleton width={150} height={24} />
      </div>

     
      <div className="flex w-full max-w-md justify-around gap-4 pt-7">
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex flex-col items-center gap-3">
            <AppSkeleton circle width={75} height={75} />
            <AppSkeleton width={65} height={13} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardHomeSkeleton;