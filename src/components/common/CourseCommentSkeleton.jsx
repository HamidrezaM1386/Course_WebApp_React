import AppSkeleton from "./Skeleton";

const CourseCommentSkeleton = ({ count = 1, compact = false }) => {
  return Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`ounded-2xl p-5 ${
        compact ? "rounded-xl bg-default-gray" : "bg-default-light"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <AppSkeleton width={compact ? 90 : 120} height={15} />

        {!compact && <AppSkeleton width={85} height={13} />}
      </div>

      <div className="mt-4">
        <AppSkeleton width="45%" height={18} />
      </div>

      <div className="mt-3 space-y-2">
        <AppSkeleton count={2} height={13} />
      </div>

      {!compact && (
        <div className="mt-5 flex items-center gap-5">
          <AppSkeleton width={55} height={20} />
          <AppSkeleton width={55} height={20} />
        </div>
      )}
    </div>
  ));
};

export default CourseCommentSkeleton;