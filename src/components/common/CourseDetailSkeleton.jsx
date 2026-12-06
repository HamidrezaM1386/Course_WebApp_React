import AppSkeleton from "./Skeleton";

const CourseDetailSkeleton = () => {
  return (
    <main dir="rtl"  className="mt-20 min-h-screen w-full bg-background-default px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1440px]">
        {/* Breadcrumb */}
        <div className="mb-8 flex justify-center gap-3">
          <AppSkeleton width={40} height={18} />
          <AppSkeleton width={60} height={18} />
          <AppSkeleton width={70} height={18} />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.58fr)]">
          <section className="min-w-0">
            <div className="mb-7 space-y-3">
              <AppSkeleton width="65%" height={30} />
              <AppSkeleton count={2} height={15} />
            </div>

            <AppSkeleton width="100%" height={350} borderRadius={16} />

            <div className="mt-5 flex justify-between gap-3">
              <AppSkeleton width={90} height={28} />
              <AppSkeleton width={90} height={28} />
              <AppSkeleton width={90} height={28} />
            </div>

            {/* Teacher */}
            <div className="mt-5 flex items-center gap-3 rounded-full p-3">
              <AppSkeleton circle width={48} height={48} />

              <div className="flex-1 space-y-2">
                <AppSkeleton width="35%" height={14} />
                <AppSkeleton width="55%" height={12} />
              </div>
            </div>

            {/* Rating */}
            <div className="mt-6 rounded-3xl p-5">
              <AppSkeleton width="45%" height={20} />

              <div className="mt-7 flex justify-between">
                <AppSkeleton width={140} height={24} />
                <AppSkeleton width={80} height={20} />
              </div>
            </div>
          </section>

          {/* Course Information */}
          <aside className="space-y-5">
            <div className="rounded-3xl p-6">
              <AppSkeleton width="45%" height={22} />

              <div className="mt-7 space-y-7">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="flex justify-between gap-3">
                    <AppSkeleton width="45%" height={18} />
                    <AppSkeleton width="30%" height={18} />
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <AppSkeleton width="100%" height={46} borderRadius={30} />
              </div>
            </div>
          </aside>

          {/* Course Description */}
          <section className="rounded-3xl bg-default-light p-6 shadow-sm lg:col-span-2">
            <AppSkeleton width={120} height={26} />

            <div className="mt-6 space-y-3">
              <AppSkeleton count={5} height={16} />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default CourseDetailSkeleton;