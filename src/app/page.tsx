export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Upcoming Events
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse and purchase tickets for local events and workshops in your area.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Event cards will be rendered here */}
        <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
          Loading events...
        </div>
      </section>
    </div>
  )
}
