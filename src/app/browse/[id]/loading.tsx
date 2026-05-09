export default function MovieDetailLoading() {
  return (
    <div className="bg-[#141414] min-h-screen">
      <div className="h-[56vw] max-h-[90vh] min-h-[500px] skeleton" />
      <div className="max-w-[1200px] mx-auto px-4 md:px-14 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="w-48 h-7 skeleton rounded" />
            <div className="w-full h-24 skeleton rounded" />
          </div>
          <div className="h-48 skeleton rounded" />
        </div>
      </div>
    </div>
  );
}