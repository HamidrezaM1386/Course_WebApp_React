import AppSkeleton from "./Skeleton";

const BlogCardSkeleton = () => {
  return (
    <div className="w-full max-w-[400px] rounded-[32px] bg-default-light p-4 shadow-[0_0_25px_rgba(124,58,237,0.12)]">
      {/* Blog Image */}
      <div className="flex h-[200px] items-center justify-center">
        <AppSkeleton width={180} height={150} borderRadius={12} />
      </div>


      <div className="mt-2 flex justify-center">
        <AppSkeleton width="65%" height={20} />
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <AppSkeleton width={65} height={16} />
        <AppSkeleton width={90} height={16} />
        <AppSkeleton width={55} height={16} />
      </div>
    </div>
  );
};

export default BlogCardSkeleton;