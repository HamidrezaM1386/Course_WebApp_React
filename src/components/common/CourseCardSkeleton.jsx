import AppSkeleton from "./Skeleton";

const CourseCardSkeleton = () => {
  return (
    <div className="flex w-full max-w-[370px] min-w-0 flex-col overflow-hidden rounded-[24px] bg-default-light p-3 shadow-3xl">
      {/* Course Image */}
      <div className="flex h-[115px] items-center justify-center">
        <AppSkeleton width={120} height={94} borderRadius={12} />
      </div>

      {/* Course Title and Teacher */}
      <div className="flex items-center justify-between px-5">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <AppSkeleton width="85%" height={17} />
          <AppSkeleton width={90} height={4} />
          <AppSkeleton width="60%" height={14} />
        </div>

        <AppSkeleton width={28} height={28} />
      </div>

      {/* Course Details */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-background-default px-2 py-3 shadow-3xl">
        <AppSkeleton width={55} height={16} />
        <AppSkeleton width={65} height={16} />
        <AppSkeleton width={75} height={16} />
      </div>

      {/* Actions and Price */}
      <div className="mt-3 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <AppSkeleton width={32} height={32} borderRadius={6} />
          <AppSkeleton width={32} height={32} borderRadius={6} />
        </div>

        <div className="flex flex-col items-start gap-2">
          <AppSkeleton width={65} height={12} />
          <AppSkeleton width={95} height={17} />
        </div>
      </div>
    </div>
  );
};

export default CourseCardSkeleton;