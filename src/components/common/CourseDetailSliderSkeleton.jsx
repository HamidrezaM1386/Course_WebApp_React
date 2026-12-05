import AppSkeleton from "./Skeleton";

const CourseDetailSliderSkeleton = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex min-h-[440px] w-full flex-col justify-between rounded-[32px] bg-default-light p-6 shadow-3xl"
        >
          <div className="flex items-center justify-start gap-2">
            <AppSkeleton width={80} height={30} borderRadius={30} />
            <AppSkeleton width={80} height={30} borderRadius={30} />
          </div>

          <div className="my-4 flex h-[145px] w-full items-center justify-center">
            <AppSkeleton width={144} height={144} borderRadius={12} />
          </div>

          <div className="flex flex-col items-end gap-4 px-1 pb-3">
            <AppSkeleton width="85%" height={23} />
            <AppSkeleton width={104} height={4} />
          </div>

          <div className="flex w-full justify-end px-1">
            <AppSkeleton width={90} height={13} />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AppSkeleton width={40} height={40} borderRadius={12} />
              <AppSkeleton width={40} height={40} borderRadius={12} />
            </div>

            <AppSkeleton width={110} height={25} />
          </div>
        </div>
      ))}
    </>
  );
};

export default CourseDetailSliderSkeleton;
