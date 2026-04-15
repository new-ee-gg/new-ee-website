export function Stats() {
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="mx-auto max-w-[1400px] px-8 lg:px-16 py-16">
        <div className="grid grid-cols-3 divide-x divide-gray-200">
          <div className="text-center px-8">
            <div className="text-5xl text-gray-900 mb-2">1.000+</div>
            <div className="text-sm tracking-widest uppercase text-gray-600">Erfolgreiche Vermittlungen</div>
          </div>
          <div className="text-center px-8">
            <div className="text-5xl text-gray-900 mb-2">150+</div>
            <div className="text-sm tracking-widest uppercase text-gray-600">Partner-Unternehmen</div>
          </div>
          <div className="text-center px-8">
            <div className="text-5xl text-gray-900 mb-2">98%</div>
            <div className="text-sm tracking-widest uppercase text-gray-600">Zufriedenheitsrate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
