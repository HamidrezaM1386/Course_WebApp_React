import AppSkeleton from "./Skeleton";

const ProfileSkeleton = () => {
  return (
    <div className="flex w-full flex-col items-center gap-10 p-9.5">
      {/* Profile Picture and Name */}
      <div className="flex flex-col items-center gap-4.5">
        <AppSkeleton circle width={110} height={110} />
        <AppSkeleton width={150} height={24} />
      </div>

      {/* Profile Form */}
      <div className="flex w-full flex-wrap justify-around gap-8">
        {[1, 2].map((column) => (
          <div key={column} className="flex w-75 flex-col gap-5">
            {[1, 2].map((field) => (
              <div key={field} className="flex flex-col gap-2">
                <AppSkeleton width={75} height={16} />
                <AppSkeleton width="100%" height={48} borderRadius={10} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex w-full justify-end gap-3">
        <AppSkeleton width={145} height={48} borderRadius={30} />
      </div>
    </div>
  );
};

export default ProfileSkeleton;