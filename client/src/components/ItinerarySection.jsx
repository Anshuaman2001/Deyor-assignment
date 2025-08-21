export default function ItinerarySection() {
  const itinerary = [
    {
      day: 1,
      title: "Chandigarh to Shimla",
      date: "Sunday, August 17th, 2025",
      description: "Travel from Chandigarh to Shimla by road (approx. 115 km, 4–5 hours). Drive through the scenic Shivalik Hills, passing towns like Parwanoo and Solan. As you ascend, enjoy lush pine forests and cool mountain air. Arrive in Shimla, ready to explore its colonial charm and breathtaking hilltop views.",
      duration: "4-5 hours journey",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Drive to Shimla through hills"
    },
    {
      day: 2,
      title: "Shimla to Sangla",
      date: "Monday, August 18th, 2025",
      description: "Travel from Shimla to Sangla (around 220 km, 7-8 hours). The scenic drive takes you through Rampur and follows the beautiful Baspa River. Upon arrival in Sangla, enjoy views of the majestic Kinner Kailash Range, explore the quaint villages, visit Bering Nag Temple, and enjoy the lush orchards and peaceful surroundings.",
      duration: "7-8 hours journey",
      accommodation: "Sangla Mansion",
      image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Sangla valley with Baspa river"
    },
    {
      day: 3,
      title: "Sangla to Kalpa via Chitkul",
      date: "Tuesday, August 19th, 2025",
      description: "Travel from Sangla to Kalpa via Chitkul village. First visit Chitkul village. The scenic drive takes you along the Baspa River, passing through the picturesque village of Reckong Peo. Upon reaching Kalpa, enjoy views of the Kinnaur Kailash Range, visit Suicide Point, explore Roghi Village, and relax amidst the serene landscape.",
      special: "Chitkul Village Visit",
      accommodation: "Kalpa Mansion",
      image: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Kalpa mountain views with Kinnaur Kailash"
    },
    {
      day: 4,
      title: "Kalpa to Kaza",
      date: "Wednesday, August 20th, 2025",
      description: "Kalpa to Kaza (200 km) offers stunning views of Nako Lake, Tabo Monastery, Dhankar Monastery, and Pin Valley. The route passes through Reckong Peo, Malling Nallah (landslide-prone), and Spiti's rugged terrain—a true Himalayan adventure!",
      distance: "200km journey",
      highlight: "Ancient Monasteries",
      image: "https://images.unsplash.com/photo-1618083707368-b3823daa2726?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Journey to Kaza through Spiti valley"
    },
    {
      day: 5,
      title: "Kaza - Local Sightseeing",
      date: "Thursday, August 21st, 2025",
      description: "Explore Kaza, Spiti's vibrant capital, nestled along the Spiti River. Visit the ancient Sakya Tangyud Monastery, then browse the local Kaza Market for Tibetan souvenirs. Drive to Key Monastery, a 1,000-year-old marvel. Experience the tranquility of Chicham Bridge, Asia's highest. Enjoy local cuisine at cozy cafés with stunning valley views.",
      highlight: "Key Monastery",
      special: "Local Market",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Key Monastery in Kaza, Spiti valley"
    },
    {
      day: 6,
      title: "Kaza to Chandrataal",
      date: "Friday, August 22nd, 2025",
      description: "Leave Kaza, driving through barren Spiti landscapes via Losar, the last village before Kunzum. Ascend the majestic Kunzum Pass (4,551m), offering stunning Himalayan vistas. Take a thrilling off-road detour to Chandratal Lake, where its shimmering blue waters contrast against the rugged terrain. Camp under a starlit sky, embracing Spiti's surreal beauty.",
      highlight: "Kunzum Pass (4,551m)",
      accommodation: "Chandrataal Camps",
      image: "https://images.unsplash.com/photo-1464822759844-d150baac0714?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Beautiful Chandrataal lake with mountain reflections"
    },
    {
      day: 7,
      title: "Chandrataal to Manali",
      date: "Saturday, August 23rd, 2025",
      description: "Begin your journey from the serene Chandratal Lake, driving through the rugged terrain of Batal and Chacha-Chachi Dhaba. Cross the adventurous Kunzum Pass (4,551m) and navigate the treacherous Gramphu stretch before reaching the lush valleys of Atal Tunnel. Arrive in Manali, greeted by pine forests, riverside cafes, and bustling markets.",
      highlight: "Atal Tunnel",
      accommodation: "River Pine Resorts",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Scenic Manali with pine forests and mountains"
    },
    {
      day: 8,
      title: "Manali to Chandigarh",
      date: "Sunday, August 24th, 2025",
      description: "Board your car in the afternoon for journey from Manali to Chandigarh (around 310 km, 8-10 hours). Enjoy the scenic views of Kullu Valley as you descend from the mountains. After a few stopovers for refreshments, relax and wake up to the urban landscapes of Chandigarh.",
      duration: "8-10 hours journey • Airport transfer included",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Journey from Manali back to Chandigarh"
    }
  ];

  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Day-by-Day Itinerary</h2>
      
      <div className="space-y-8">
        {itinerary.map((day, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img 
                  src={day.image} 
                  alt={day.alt}
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center mr-4 font-semibold">
                    {day.day}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{day.title}</h3>
                    <p className="text-gray-600">{day.date}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{day.description}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  {day.duration && (
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {day.duration}
                    </div>
                  )}
                  {day.distance && (
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                      </svg>
                      {day.distance}
                    </div>
                  )}
                  {day.special && (
                    <div className="flex items-center text-accent">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      {day.special}
                    </div>
                  )}
                  {day.highlight && (
                    <div className="flex items-center text-accent">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-2 0H3m2-16h14M7 8h6m-6 8h6m-6-4h6"></path>
                      </svg>
                      {day.highlight}
                    </div>
                  )}
                  {day.accommodation && (
                    <div className="flex items-center text-secondary">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                      </svg>
                      {day.accommodation}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
