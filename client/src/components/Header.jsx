export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-primary">Deyor Adventures</h1>
            <span className="text-sm text-gray-500">Trip Confirmation</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Trip ID</p>
            <p className="font-semibold text-lg">#2047802</p>
          </div>
        </div>
      </div>
    </header>
  );
}
