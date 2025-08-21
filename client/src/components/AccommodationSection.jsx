export default function AccommodationSection() {
  const accommodations = [
    {
      name: "Sangla Mansion",
      checkin: "August 18th",
      rooms: "2 Deluxe Room",
      guests: "4 Pax",
      meals: "Dinner + Breakfast",
      night: "Night 2 of your journey",
      image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Sangla Mansion accommodation"
    },
    {
      name: "Kalpa Mansion",
      checkin: "August 19th",
      rooms: "2 Deluxe Room",
      guests: "4 Pax",
      meals: "Dinner + Breakfast",
      night: "Night 3 of your journey",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Kalpa Mansion mountain views"
    },
    {
      name: "Chandrataal Camps",
      checkin: "August 22nd",
      rooms: "2 Deluxe Room",
      guests: "4 Pax",
      meals: "Dinner + Breakfast",
      night: "Night 6 - Starlit camping",
      image: "https://images.unsplash.com/photo-1464822759844-d150baac0714?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Chandrataal lake camping site",
      special: true
    },
    {
      name: "River Pine Resorts & Spa",
      checkin: "August 23rd",
      rooms: "2 Deluxe Room",
      guests: "4 Pax",
      meals: "Dinner + Breakfast",
      night: "Night 7 - Final luxury stay",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "River Pine Resorts Manali",
      luxury: true
    }
  ];

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Your Accommodations</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {accommodations.map((accommodation, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <img 
              src={accommodation.image} 
              alt={accommodation.alt}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{accommodation.name}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
                Check-in: {accommodation.checkin}
              </div>
              <div className="text-sm text-gray-700 mb-3">
                <p>{accommodation.rooms} • {accommodation.guests}</p>
                <p className="text-secondary font-medium">{accommodation.meals}</p>
              </div>
              <div className={`p-3 rounded-lg ${accommodation.special ? 'bg-accent/10' : accommodation.luxury ? 'bg-green-50' : 'bg-blue-50'}`}>
                <p className={`text-sm ${accommodation.special ? 'text-accent-600' : accommodation.luxury ? 'text-green-700' : 'text-blue-700'}`}>
                  {accommodation.night}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
