// ---------- Mock data ----------
const state = {
  trips: [
    {
      id: "lisbon",
      name: "Lisbon Getaway",
      status: "ongoing",
      location: "Lisbon, Portugal",
      dayLabel: "Day 3 of 3",
      dateRange: "Jun 15 – 17",
      cover: "linear-gradient(165deg, #E59A66 0%, #C5603B 45%, #2C4254 100%)",
      people: [
        { name: "Mei", role: "organizer", initials: "M", color: "#9A6F9E" },
        {
          name: "Ari (you)",
          role: "participant",
          initials: "A",
          color: "#E08D5B",
          isYou: true,
        },
        { name: "Nic", role: "participant", initials: "N", color: "#5B7B9A" },
        { name: "Theo", role: "participant", initials: "T", color: "#C5603B" },
      ],
      itinerary: [
        {
          dayLabel: "Day 1 · Tue, Jun 15",
          weekdayShort: "Tue",
          dateNum: 15,
          state: "past",
          items: [
            {
              time: "10:00",
              title: "Arrive & check in",
              participants: ["Mei", "Ari (you)", "Nic", "Theo"],
            },
            {
              time: "19:00",
              endTime: "21:00",
              title: "Welcome dinner",
              description: "Rooftop restaurant in Chiado, smart casual.",
              participants: ["Mei", "Ari (you)", "Nic", "Theo"],
            },
          ],
        },
        {
          dayLabel: "Day 2 · Wed, Jun 16",
          weekdayShort: "Wed",
          dateNum: 16,
          state: "past",
          items: [
            {
              time: "09:30",
              endTime: "13:00",
              title: "Belém day trip",
              participants: ["Ari (you)", "Nic", "Theo"],
            },
            {
              time: "10:00",
              endTime: "12:00",
              title: "Spa morning",
              participants: ["Mei"],
            },
            {
              time: "20:00",
              endTime: "22:30",
              title: "Bairro Alto bar hop",
              description: "Starting at Pensão Amor, moving bar to bar.",
              participants: ["Ari (you)", "Nic", "Theo"],
            },
          ],
        },
        {
          dayLabel: "Day 3 · Thu, Jun 17",
          weekdayShort: "Thu",
          dateNum: 17,
          state: "today",
          items: [
            {
              time: "10:00",
              endTime: "12:00",
              title: "City walking tour",
              participants: ["Nic"],
              participating: false,
            },
            {
              time: "11:00",
              endTime: "15:00",
              title: "Beach at Costa da Caparica",
              description: "Bus leaves from Cais do Sodré — bring sunscreen.",
              participants: ["Ari (you)", "Mei", "Theo"],
              participating: true,
            },
            {
              time: "16:00",
              endTime: "17:00",
              title: "Miradouro de Santa Catarina",
              description: "Viewpoint stop on the way back, great for photos.",
              participants: ["Ari (you)", "Mei", "Theo"],
              participating: true,
            },
            {
              time: "18:00",
              title: "Miradouro sunset drinks",
              participants: ["Mei", "Ari (you)", "Nic", "Theo"],
              participating: true,
              pending: false,
              resolvedByPoll: true,
              pollId: "lisbon-predinner-poll",
            },
            {
              time: "21:00",
              title: "What movie should we watch tonight? — poll in progress",
              participants: ["Mei", "Ari (you)", "Nic", "Theo"],
              participating: true,
              pending: true,
              pollId: "lisbon-movie-poll",
            },
          ],
        },
      ],
      bookings: [
        {
          icon: "✈️",
          title: "Flight TAP Air Portugal TP1234",
          meta: "Jun 15, 08:20 → 11:05 · JFK to LIS",
          confirmation: "FLT-58820",
        },
        {
          icon: "🏨",
          title: "Hotel Avenida Palace",
          meta: "Jun 15 – 17 · 2 rooms, double occupancy",
          confirmation: "HTL-48213",
        },
        {
          icon: "🚗",
          title: "Rental car · Sixt",
          meta: "Pickup Jun 15, 10:00 · Drop-off Jun 17, 18:00",
          confirmation: "CAR-99214",
        },
        {
          icon: "🎟️",
          title: "Belém Tower tickets",
          meta: "Jun 16 · 4 tickets, timed entry 10:00",
          confirmation: "TKT-77310",
        },
        {
          icon: "🍽️",
          title: "Time Out Market reservation",
          meta: "Jun 17, 20:30 · Table for 3",
          confirmation: "RES-30142",
        },
      ],
      expenses: {
        bills: [
          {
            id: "bill-welcome-dinner",
            title: "Welcome dinner",
            paidBy: "Mei",
            amount: 150,
            splitAmong: ["Mei", "Ari (you)", "Nic", "Theo"],
          },
          {
            id: "bill-bar-hop",
            title: "Bairro Alto bar hop",
            paidBy: "Nic",
            amount: 60,
            splitAmong: ["Ari (you)", "Nic", "Theo"],
          },
          {
            id: "bill-final-dinner",
            title: "Final dinner + wine",
            paidBy: "Theo",
            amount: 140,
            splitAmong: ["Ari (you)", "Mei", "Theo"],
          },
        ],
      },
      polls: [
        {
          id: "lisbon-predinner-poll",
          title: "What should we do before dinner?",
          anonymous: false,
          status: "finished",
          createdAt: Date.now() - 100 * 60 * 1000,
          endsAtLabel: "5:30 PM",
          winner: "Miradouro sunset drinks",
          dayIndex: 2,
          startTime: "18:00",
          deadlineOffset: 30,
          options: [
            {
              label: "Miradouro sunset drinks",
              description: "Rooftop viewpoint, great light",
              image: "linear-gradient(135deg, #F6A9C9 0%, #C9508A 100%)",
              keywords: ["Views", "Drinks", "Sunset"],
              voters: ["Mei", "Nic"],
            },
            {
              label: "Quick shopping in Chiado",
              description: "Browse the shops before dinner",
              image: "linear-gradient(135deg, #9AC8E0 0%, #2E6B8A 100%)",
              keywords: ["Shopping", "Casual"],
              voters: ["Theo"],
            },
            {
              label: "Rest at the hotel",
              description: "Low-key, recharge before dinner",
              image: "linear-gradient(135deg, #C9CFD6 0%, #707B8A 100%)",
              keywords: ["Relaxed", "Free"],
              voters: [],
            },
          ],
        },
        {
          id: "lisbon-movie-poll",
          title: "What movie should we watch tonight?",
          anonymous: false,
          status: "active",
          createdAt: Date.now() - 20 * 60 * 1000,
          endsAtLabel: "8:30 PM",
          dayIndex: 2,
          startTime: "21:00",
          deadlineOffset: 30,
          options: [
            {
              label: "Comedy night",
              description: "Something light and funny",
              image: "linear-gradient(135deg, #F6C99A 0%, #E0784A 100%)",
              keywords: ["Funny", "Easy watch"],
              voters: ["Theo"],
            },
            {
              label: "Action thriller",
              description: "High energy, keeps everyone awake",
              image: "linear-gradient(135deg, #B8E0B0 0%, #4A9E5C 100%)",
              keywords: ["Action", "Exciting"],
              voters: ["Mei"],
            },
            {
              label: "Portuguese classic",
              description: "A local film, with subtitles",
              image: "linear-gradient(135deg, #D7C4F6 0%, #7A52C9 100%)",
              keywords: ["Local", "Subtitled"],
              voters: [],
            },
          ],
        },
      ],
    },
    {
      id: "dolomites",
      name: "Dolomites Hike",
      status: "upcoming",
      location: "Dolomites, Italy",
      dateRange: "Jul 12 – 17 · in 25 days",
      cover: "linear-gradient(165deg, #7FA0B0 0%, #3E5568 100%)",
      people: [
        {
          name: "Ari (you)",
          role: "organizer",
          initials: "A",
          color: "#E08D5B",
          isYou: true,
        },
        { name: "Mira", role: "participant", initials: "M", color: "#9A6F9E" },
        { name: "Sam", role: "participant", initials: "S", color: "#3E5568" },
        { name: "Jo", role: "participant", initials: "J", color: "#C5603B" },
        { name: "Lee", role: "participant", initials: "L", color: "#4F6B52" },
      ],
      itinerary: [
        {
          dayLabel: "Day 1 · Sun, Jul 12",
          weekdayShort: "Sun",
          dateNum: 12,
          items: [
            {
              time: "14:00",
              title: "Arrive & check into mountain lodge",
              participants: ["Mira", "Ari (you)", "Sam", "Jo", "Lee"],
            },
            {
              time: "19:00",
              title: "Welcome dinner",
              description: "Lodge restaurant, hearty mountain food.",
              participants: ["Mira", "Ari (you)", "Sam", "Jo", "Lee"],
            },
          ],
        },
        {
          dayLabel: "Day 2 · Mon, Jul 13",
          weekdayShort: "Mon",
          dateNum: 13,
          items: [
            {
              time: "07:00",
              endTime: "13:00",
              title: "Tre Cime di Lavaredo hike",
              description: "Bring layers — weather shifts fast up there.",
              participants: ["Mira", "Ari (you)", "Sam", "Jo", "Lee"],
            },
            {
              time: "19:30",
              title: "Group dinner at the lodge",
              participants: ["Mira", "Ari (you)", "Sam", "Jo", "Lee"],
            },
          ],
        },
      ],
      bookings: [
        {
          icon: "✈️",
          title: "Flight Lufthansa LH8821",
          meta: "Jul 12, 07:10 → 09:55 · JFK to VCE",
          confirmation: "FLT-66120",
        },
        {
          icon: "🏔️",
          title: "Rifugio Auronzo mountain lodge",
          meta: "Jul 12 – 17 · 3 rooms",
          confirmation: "LDG-20194",
        },
      ],
      expenses: {
        bills: [
          {
            id: "bill-dolomites-lodge",
            title: "Lodge deposit",
            paidBy: "Ari (you)",
            amount: 220,
            splitAmong: ["Mira", "Ari (you)", "Sam", "Jo", "Lee"],
          },
        ],
      },
    },
    {
      id: "bali",
      name: "Bali Reset",
      status: "upcoming",
      location: "Bali, Indonesia",
      dateRange: "Sep 3 – 10 · in 78 days",
      cover: "linear-gradient(165deg, #6FA88A 0%, #2F5D4A 100%)",
      people: [
        {
          name: "Ari (you)",
          role: "organizer",
          initials: "A",
          color: "#E08D5B",
          isYou: true,
        },
        { name: "Ren", role: "participant", initials: "R", color: "#4F6B52" },
      ],
      itinerary: [
        {
          dayLabel: "Day 1 · Thu, Sep 3",
          weekdayShort: "Thu",
          dateNum: 3,
          items: [
            {
              time: "15:00",
              title: "Arrive & check into villa",
              participants: ["Ari (you)", "Ren"],
            },
            {
              time: "19:00",
              title: "Welcome dinner at the villa",
              participants: ["Ari (you)", "Ren"],
            },
          ],
        },
        {
          dayLabel: "Day 2 · Fri, Sep 4",
          weekdayShort: "Fri",
          dateNum: 4,
          items: [
            {
              time: "09:00",
              title: "Sunrise yoga session",
              participants: ["Ari (you)", "Ren"],
            },
            {
              time: "14:00",
              title: "Spa afternoon",
              description: "Couples massage + rice-paddy view soak.",
              participants: ["Ari (you)", "Ren"],
            },
          ],
        },
      ],
      bookings: [
        {
          icon: "✈️",
          title: "Flight Singapore Airlines SQ938",
          meta: "Sep 3, 00:35 → 14:50 · JFK to DPS",
          confirmation: "FLT-71029",
        },
        {
          icon: "🏡",
          title: "Ubud rice-field villa",
          meta: "Sep 3 – 10 · 1 villa, private pool",
          confirmation: "VIL-30857",
        },
      ],
      expenses: {
        bills: [
          {
            id: "bill-bali-villa",
            title: "Villa deposit",
            paidBy: "Ren",
            amount: 180,
            splitAmong: ["Ari (you)", "Ren"],
          },
        ],
      },
    },
    {
      id: "tokyo",
      name: "Tokyo Weekend",
      status: "past",
      location: "Tokyo, Japan",
      dateRange: "Apr 4 – 7 · 32 days ago",
      cover: "linear-gradient(165deg, #B25C7A 0%, #4A3B5C 100%)",
      people: [
        {
          name: "Ari (you)",
          role: "organizer",
          initials: "A",
          color: "#E08D5B",
          isYou: true,
        },
        { name: "Ren", role: "participant", initials: "R", color: "#4F6B52" },
        { name: "Nic", role: "participant", initials: "N", color: "#5B7B9A" },
      ],
      itinerary: [
        {
          dayLabel: "Day 1 · Sat, Apr 4",
          weekdayShort: "Sat",
          dateNum: 4,
          state: "past",
          items: [
            {
              time: "16:00",
              title: "Arrive & check in",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
            {
              time: "19:00",
              title: "Welcome ramen dinner",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
          ],
        },
        {
          dayLabel: "Day 2 · Sun, Apr 5",
          weekdayShort: "Sun",
          dateNum: 5,
          state: "past",
          items: [
            {
              time: "09:00",
              endTime: "12:00",
              title: "Senso-ji Temple & Asakusa",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
            {
              time: "13:00",
              title: "Sushi lunch at Tsukiji Outer Market",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
            {
              time: "16:00",
              endTime: "19:00",
              title: "Shibuya & Harajuku shopping",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
            {
              time: "20:00",
              title: "Izakaya dinner",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
          ],
        },
        {
          dayLabel: "Day 3 · Mon, Apr 6",
          weekdayShort: "Mon",
          dateNum: 6,
          state: "past",
          items: [
            {
              time: "08:00",
              endTime: "18:00",
              title: "Day trip to Hakone",
              description: "Mt Fuji views, weather permitting.",
              participants: ["Ari (you)", "Ren"],
              participating: true,
            },
            {
              time: "19:30",
              title: "Dinner back in Tokyo",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
          ],
        },
        {
          dayLabel: "Day 4 · Tue, Apr 7",
          weekdayShort: "Tue",
          dateNum: 7,
          state: "past",
          items: [
            {
              time: "10:00",
              title: "Last-minute souvenir shopping",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
            {
              time: "14:00",
              title: "Depart for airport",
              participants: ["Ari (you)", "Ren", "Nic"],
            },
          ],
        },
      ],
      bookings: [
        {
          icon: "✈️",
          title: "Flight ANA NH1102",
          meta: "Apr 4, 11:05 → Apr 5, 14:40 · JFK to HND",
          confirmation: "FLT-40221",
        },
        {
          icon: "🏨",
          title: "Shinjuku Granbell Hotel",
          meta: "Apr 4 – 7 · 2 rooms",
          confirmation: "HTL-91823",
        },
        {
          icon: "🚄",
          title: "JR Pass (7-day)",
          meta: "3 passes, activated Apr 4",
          confirmation: "JR-58410",
        },
      ],
      expenses: {
        bills: [
          {
            id: "bill-tokyo-hotel",
            title: "Hotel + transport",
            paidBy: "Nic",
            amount: 300,
            splitAmong: ["Ari (you)", "Ren", "Nic"],
          },
          {
            id: "bill-tokyo-food",
            title: "Sushi lunch & izakaya dinners",
            paidBy: "Ari (you)",
            amount: 165,
            splitAmong: ["Ari (you)", "Ren", "Nic"],
          },
          {
            id: "bill-tokyo-hakone",
            title: "Hakone day trip tickets",
            paidBy: "Ren",
            amount: 90,
            splitAmong: ["Ari (you)", "Ren"],
          },
        ],
        payments: [
          { from: "Ari (you)", to: "Nic", amount: 45 },
          { from: "Ren", to: "Ari (you)", amount: 10 },
        ],
      },
      polls: [
        {
          id: "tokyo-firstnight-poll",
          title: "Where should we eat the first night?",
          anonymous: false,
          status: "finished",
          createdAt: Date.now() - 96 * 24 * 60 * 60 * 1000,
          endsAtLabel: "5:00 PM",
          winner: "Ramen Street, Tokyo Station",
          dayIndex: 0,
          startTime: "19:00",
          deadlineOffset: 30,
          options: [
            {
              label: "Ramen Street, Tokyo Station",
              description: "8 famous ramen shops in one alley",
              keywords: ["Ramen", "Casual"],
              voters: ["Ari (you)", "Nic"],
            },
            {
              label: "Conveyor belt sushi",
              description: "Fast, fun, and cheap",
              keywords: ["Sushi", "Quick"],
              voters: ["Ren"],
            },
          ],
        },
      ],
    },
    {
      id: "porto",
      name: "Porto Long Weekend",
      status: "past",
      location: "Porto, Portugal",
      dateRange: "Feb 14 – 16 · 84 days ago",
      cover: "linear-gradient(165deg, #C9A063 0%, #5B4632 100%)",
      people: [
        {
          name: "Ari (you)",
          role: "organizer",
          initials: "A",
          color: "#E08D5B",
          isYou: true,
        },
        { name: "Nic", role: "participant", initials: "N", color: "#5B7B9A" },
      ],
      itinerary: [
        {
          dayLabel: "Day 1 · Sat, Feb 14",
          weekdayShort: "Sat",
          dateNum: 14,
          state: "past",
          items: [
            {
              time: "15:00",
              title: "Arrive & check in",
              participants: ["Ari (you)", "Nic"],
            },
            {
              time: "19:00",
              title: "Francesinha dinner",
              description: "The classic Porto sandwich, at Café Santiago.",
              participants: ["Ari (you)", "Nic"],
            },
          ],
        },
        {
          dayLabel: "Day 2 · Sun, Feb 15",
          weekdayShort: "Sun",
          dateNum: 15,
          state: "past",
          items: [
            {
              time: "10:00",
              endTime: "13:00",
              title: "Livraria Lello & Clérigos Tower",
              participants: ["Ari (you)", "Nic"],
            },
            {
              time: "14:00",
              title: "Port wine cellar tour & tasting",
              description: "Vila Nova de Gaia, riverside cellars.",
              participants: ["Ari (you)", "Nic"],
            },
            {
              time: "20:00",
              title: "Fado dinner show",
              participants: ["Ari (you)", "Nic"],
            },
          ],
        },
        {
          dayLabel: "Day 3 · Mon, Feb 16",
          weekdayShort: "Mon",
          dateNum: 16,
          state: "past",
          items: [
            {
              time: "11:00",
              title: "Ribeira riverside walk",
              participants: ["Ari (you)", "Nic"],
            },
            {
              time: "15:00",
              title: "Depart for airport",
              participants: ["Ari (you)", "Nic"],
            },
          ],
        },
      ],
      bookings: [
        {
          icon: "✈️",
          title: "Flight TAP Air Portugal TP1968",
          meta: "Feb 14, 09:15 → 11:40 · JFK to OPO",
          confirmation: "FLT-20956",
        },
        {
          icon: "🏨",
          title: "Hotel Carris Porto Ribeira",
          meta: "Feb 14 – 16 · 1 room, twin beds",
          confirmation: "HTL-63310",
        },
      ],
      expenses: {
        bills: [
          {
            id: "bill-porto-hotel",
            title: "Hotel",
            paidBy: "Ari (you)",
            amount: 210,
            splitAmong: ["Ari (you)", "Nic"],
          },
          {
            id: "bill-porto-wine-tour",
            title: "Port wine cellar tour",
            paidBy: "Nic",
            amount: 50,
            splitAmong: ["Ari (you)", "Nic"],
          },
          {
            id: "bill-porto-fado",
            title: "Fado dinner show",
            paidBy: "Ari (you)",
            amount: 80,
            splitAmong: ["Ari (you)", "Nic"],
          },
        ],
        payments: [{ from: "Nic", to: "Ari (you)", amount: 120 }],
      },
      polls: [
        {
          id: "porto-tour-poll",
          title: "Which wine cellar should we tour?",
          anonymous: false,
          status: "finished",
          createdAt: Date.now() - 130 * 24 * 60 * 60 * 1000,
          endsAtLabel: "12:00 PM",
          winner: "Graham's Lodge",
          dayIndex: 1,
          startTime: "14:00",
          deadlineOffset: 30,
          options: [
            {
              label: "Graham's Lodge",
              description: "Riverside views, classic tawny port",
              keywords: ["Views", "Classic"],
              voters: ["Ari (you)"],
            },
            {
              label: "Ferreira Cellars",
              description: "Smaller, more intimate tasting",
              keywords: ["Intimate", "Local"],
              voters: ["Nic"],
            },
          ],
        },
      ],
    },
  ],
  activityLog: [
    {
      id: "act-seed-movie-poll",
      personName: "Theo",
      tripName: "Lisbon Getaway",
      tripId: "lisbon",
      message: 'Created a poll "What movie should we watch tonight?"',
      target: { type: "poll", pollId: "lisbon-movie-poll" },
      timestamp: Date.now() - 20 * 60 * 1000,
      read: false,
    },
    {
      id: "act-seed-poll-finished",
      personName: "Ari (you)",
      tripName: "Lisbon Getaway",
      tripId: "lisbon",
      message:
        'Poll "What should we do before dinner?" finished — Miradouro sunset drinks won.',
      target: { type: "trip" },
      timestamp: Date.now() - 45 * 60 * 1000,
      read: true,
    },
    {
      id: "act-seed-poll-update",
      personName: "Mei",
      tripName: "Lisbon Getaway",
      tripId: "lisbon",
      message: 'Voted on "What should we do before dinner?"',
      target: { type: "trip" },
      timestamp: Date.now() - 60 * 60 * 1000,
      read: true,
    },
    {
      id: "act-seed-1",
      personName: "Mei",
      tripName: "Lisbon Getaway",
      tripId: "lisbon",
      message: 'Created a poll "What should we do before dinner?"',
      target: { type: "trip" },
      timestamp: Date.now() - 100 * 60 * 1000,
      read: true,
    },
    {
      id: "act-seed-2",
      personName: "Nic",
      tripName: "Lisbon Getaway",
      tripId: "lisbon",
      message: "Paid for Bairro Alto bar hop.",
      target: { type: "expense" },
      timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
      read: true,
    },
    {
      id: "act-seed-3",
      personName: "Mei",
      tripName: "Lisbon Getaway",
      tripId: "lisbon",
      message: "Created the trip.",
      target: { type: "trip" },
      timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
      read: true,
    },
  ],
  profile: {
    name: "Ari (you)",
    email: "ari@email.com",
    phone: "+1 555 0123",
    avatarInitials: "A",
    avatarColor: "#E08D5B",
    paymentMethods: [
      { icon: "💳", label: "Visa", detail: "•••• 4821" },
      { icon: "🏦", label: "Chase Checking", detail: "•••• 7733" },
      { icon: "📱", label: "Apple Pay", detail: "Enabled" },
    ],
    settings: [
      { icon: "✏️", label: "Edit profile" },
      { icon: "🔔", label: "Notification preferences" },
      { icon: "🔒", label: "Privacy & security" },
      { icon: "❓", label: "Help & support" },
    ],
  },
};

const PEOPLE_DIRECTORY = {
  "Ari (you)": { initials: "A", color: "#E08D5B" },
  Mei: { initials: "M", color: "#9A6F9E" },
  Ren: { initials: "R", color: "#4F6B52" },
  Nic: { initials: "N", color: "#5B7B9A" },
  Theo: { initials: "T", color: "#C5603B" },
  Mira: { initials: "M", color: "#9A6F9E" },
  Sam: { initials: "S", color: "#3E5568" },
  Jo: { initials: "J", color: "#C5603B" },
  Lee: { initials: "L", color: "#4F6B52" },
};

function lookupPersonGlobal(name) {
  return (
    PEOPLE_DIRECTORY[name] || {
      initials: name.charAt(0).toUpperCase(),
      color: "#8A8F87",
    }
  );
}

function logActivity(personName, trip, message, target) {
  const entry = {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    personName,
    tripName: trip.name,
    tripId: trip.id,
    message,
    target: target || { type: "trip" },
    timestamp: Date.now(),
    read: false,
  };
  state.activityLog.unshift(entry);
  updateUpdatesBadge();
}

function navigateToActivity(entry) {
  const target = entry.target || { type: "trip" };
  if (target.type === "people") {
    renderCurrentTrip(entry.tripId);
    renderPeopleList(entry.tripId);
    showScreen("people-list");
  } else if (target.type === "poll") {
    renderPollsScreen(entry.tripId);
    showScreen("live-poll");
  } else if (target.type === "expense") {
    returnToExpenseTab(entry.tripId);
  } else {
    renderCurrentTrip(entry.tripId);
    showScreen("current-trip");
  }
}

function unreadNotificationCount() {
  return state.activityLog.filter((e) => !e.read).length;
}

function updateUpdatesBadge() {
  const badge = document.getElementById("nav-updates-badge");
  if (!badge) return;
  const count = unreadNotificationCount();
  if (count > 0) {
    badge.textContent = count > 9 ? "9+" : String(count);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function markAllNotificationsRead() {
  state.activityLog.forEach((e) => {
    e.read = true;
  });
  updateUpdatesBadge();
}

document.getElementById("mark-all-read-btn").addEventListener("click", () => {
  markAllNotificationsRead();
  renderNotifications();
});

function formatRelativeTime(ts) {
  const diffMs = Date.now() - ts;
  const min = Math.floor(diffMs / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function renderNotifications() {
  const container = document.getElementById("notifications-list");
  if (!state.activityLog.length) {
    container.innerHTML = `<p class="empty-row">No activity yet.</p>`;
    return;
  }
  container.innerHTML = state.activityLog
    .map((entry) => {
      const person = lookupPersonGlobal(entry.personName);
      return `
      <div class="activity-row" data-activity-id="${entry.id}">
        ${entry.read ? "" : '<span class="activity-unread-dot"></span>'}
        <div class="avatar activity-avatar" style="background:${
          person.color
        }">${person.initials}</div>
        <div class="activity-row-text">
          <p class="activity-message"><strong>${
            entry.personName
          }</strong> ${entry.message}</p>
          <div class="activity-meta-row">
            <span class="activity-trip-tag">${entry.tripName}</span>
            <span class="activity-time">${formatRelativeTime(
              entry.timestamp
            )}</span>
          </div>
        </div>
      </div>`;
    })
    .join("");

  container.querySelectorAll("[data-activity-id]").forEach((row) => {
    row.addEventListener("click", () => {
      const entry = state.activityLog.find(
        (e) => e.id === row.dataset.activityId
      );
      if (!entry) return;
      entry.read = true;
      updateUpdatesBadge();
      navigateToActivity(entry);
    });
  });
}

function renderProfile() {
  const profile = state.profile;

  const avatarEl = document.getElementById("profile-avatar");
  avatarEl.textContent = profile.avatarInitials;
  avatarEl.style.background = profile.avatarColor;
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById(
    "profile-contact"
  ).textContent = `${profile.email} · ${profile.phone}`;

  document.getElementById("profile-payment-methods").innerHTML = profile
    .paymentMethods.length
    ? profile.paymentMethods
        .map(
          (pm) => `
        <div class="payment-method-row">
          <span class="payment-method-row-icon">${pm.icon}</span>
          <div class="payment-method-row-text">
            <p class="payment-method-row-label">${pm.label}</p>
            <p class="payment-method-row-detail">${pm.detail}</p>
          </div>
        </div>`
        )
        .join("")
    : `<p class="empty-row">No payment methods added yet.</p>`;

  document.getElementById("profile-settings-list").innerHTML = profile.settings
    .map(
      (s) => `
      <div class="settings-row">
        <span class="settings-row-icon">${s.icon}</span>
        <span class="settings-row-label">${s.label}</span>
        <span class="chevron">›</span>
      </div>`
    )
    .join("");
}

// ---------- Navigation ----------
// Many screens (People list, Live poll, Create poll, Current trip) are
// reachable from more than one entry point (Home, notifications, etc.), so
// "back" can't hardcode a single destination — it needs to return to
// whichever screen the user actually came from. showScreen() is the single
// chokepoint every navigation already flows through, so it doubles as a
// history stack; goBack() pops it instead of jumping to a fixed screen.
let screenHistory = [];
let suppressHistoryPush = false;

const SCREEN_RESTORE = {
  home: () => renderHome(),
  "current-trip": () => renderCurrentTrip(currentTripId),
  "people-list": () => renderPeopleList(currentTripId),
  "live-poll": () => renderPollsScreen(currentTripId),
  profile: () => renderProfile(),
  notifications: () => renderNotifications(),
  "trip-history": () => renderTripHistory(),
};

// Confirmation toasts, result screens, and forms left behind after a
// successful submit (their fields get reset, or resubmitting would
// duplicate data) are never a valid "back" destination — goBack() skips
// past them to find the screen the user was actually on before they
// started that action.
const SCREEN_SKIP_ON_BACK = new Set([
  "invite-notification",
  "poll-finished",
  "create-poll",
  "create-trip",
  "add-contact",
  "add-bill",
  "payment",
]);

// Which bottom-nav tab each screen conceptually belongs under — used so the
// nav's highlighted tab always matches what's on screen, regardless of
// whether you got there via a tab tap, a card tap, or the back button.
const SCREEN_TO_NAV_TAB = {
  home: "trips",
  "current-trip": "trips",
  "people-list": "trips",
  "live-poll": "trips",
  "create-poll": "trips",
  "create-trip": "trips",
  "add-contact": "trips",
  "invite-notification": "trips",
  "poll-finished": "trips",
  "add-bill": "trips",
  payment: "trips",
  "trip-history": "profile",
  stub: "trips",
  notifications: "notifications",
  profile: "profile",
};

function syncNavTab(name) {
  const tabName = SCREEN_TO_NAV_TAB[name];
  if (!tabName) return;
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });
}

function showScreen(name) {
  const activeEl = document.querySelector(".screen.active");
  const activeName = activeEl ? activeEl.dataset.screen : null;
  if (!suppressHistoryPush && activeName && activeName !== name) {
    screenHistory.push(activeName);
  }
  syncNavTab(name);
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.toggle("active", el.dataset.screen === name);
  });
}

function goBack(fallbackName = "home") {
  // A round-trip flow (e.g. People list -> Add person -> confirm -> Done
  // -> People list) can leave a leftover history entry for the screen the
  // user is already standing on. Popping back onto your current screen is
  // a no-op the user perceives as "back didn't do anything" — skip those
  // too, same as the transient confirmation/form screens.
  const activeEl = document.querySelector(".screen.active");
  const activeName = activeEl ? activeEl.dataset.screen : null;

  let target = screenHistory.pop();
  while (
    target &&
    (SCREEN_SKIP_ON_BACK.has(target) || target === activeName)
  ) {
    target = screenHistory.pop();
  }
  target = target || fallbackName;
  // A restore function failing to refresh a screen's data should never
  // block the actual navigation — the screen switch below must always run.
  try {
    if (SCREEN_RESTORE[target]) SCREEN_RESTORE[target]();
  } catch (err) {
    console.error(`goBack: restore for "${target}" failed`, err);
  }
  suppressHistoryPush = true;
  showScreen(target);
  suppressHistoryPush = false;
}

function showStub(title, desc, kicker = "Coming soon") {
  document.getElementById("stub-kicker").textContent = kicker;
  document.getElementById("stub-title").textContent = title;
  document.getElementById("stub-desc").textContent = desc;
  showScreen("stub");
}

// ---------- Rendering helpers ----------
function avatarStackHTML(people, max = 4) {
  const visible = people.slice(0, max);
  const overflow = people.length - visible.length;
  const bubbles = visible
    .map(
      (p) =>
        `<div class="avatar" style="background:${p.color}">${p.initials}</div>`
    )
    .join("");
  const overflowBubble =
    overflow > 0
      ? `<div class="avatar avatar-overflow">+${overflow}</div>`
      : "";
  return `<div class="avatar-stack">${bubbles}${overflowBubble}</div>`;
}

function pollTagHTML(trip) {
  const active = (trip.polls || []).filter((p) => p.status !== "finished");
  if (!active.length) return "";
  const label =
    active.length === 1 ? active[0].title : `${active.length} active polls`;
  return `<p class="trip-poll-tag">🗳️ ${label}</p>`;
}

function pollHeroBannerHTML(trip) {
  const active = (trip.polls || []).filter((p) => p.status !== "finished");
  if (!active.length) return "";
  const label =
    active.length === 1 ? active[0].title : `${active.length} active polls`;
  return `
    <button type="button" class="trip-poll-banner" data-poll-trip-id="${trip.id}">
      <span class="trip-poll-banner-label">${label}</span>
      <span class="trip-poll-banner-cta">→</span>
    </button>`;
}

// "Jul 12 – 17 · in 25 days" -> { range: "Jul 12 – 17", relative: "in 25 days" }
function splitDateRange(dateRange) {
  const idx = dateRange.indexOf(" · ");
  if (idx === -1) return { range: dateRange, relative: "" };
  return { range: dateRange.slice(0, idx), relative: dateRange.slice(idx + 3) };
}

function statusBadgeHTML(trip) {
  if (trip.status === "ongoing") {
    return `<span class="status-badge"><span class="status-badge-dot"></span>ongoing</span>`;
  }
  const { relative } = splitDateRange(trip.dateRange);
  if (!relative) return "";
  return `<span class="status-badge">${relative}</span>`;
}

function heroCardHTML(trip) {
  const { range } = splitDateRange(trip.dateRange);
  return `
    <div class="trip-card hero" data-trip-id="${trip.id}">
      <div class="trip-card-main">
        <div class="trip-card-text">
          <p class="trip-name">${trip.name}</p>
          <p class="trip-meta">${trip.location} · ${range}</p>
          ${avatarStackHTML(trip.people)}
        </div>
        <div class="trip-card-badges">
          ${statusBadgeHTML(trip)}
        </div>
      </div>
      <div class="trip-card-cta-group">
        ${pollHeroBannerHTML(trip)}
        <div class="hero-card-actions">
          <button type="button" class="hero-action-btn" data-hero-poll-id="${trip.id}"><span>Poll</span><span class="plus-icon">+</span></button>
          <button type="button" class="hero-action-btn" data-hero-expense-id="${trip.id}"><span>Expense</span><span class="plus-icon">+</span></button>
        </div>
      </div>
    </div>`;
}

function regularCardHTML(trip) {
  const { range } = splitDateRange(trip.dateRange);
  return `
    <div class="trip-card regular status-${trip.status}" data-trip-id="${trip.id}">
      <div class="trip-card-text">
        <p class="trip-name dark">${trip.name}</p>
        <p class="trip-meta dark">${trip.location} · ${range}</p>
        ${pollTagHTML(trip)}
        ${avatarStackHTML(trip.people)}
      </div>
      ${statusBadgeHTML(trip)}
    </div>`;
}

function tripHistoryCardHTML(trip) {
  const summary = computeExpenseSummary(trip);
  let balanceClass, balanceText;
  if (Math.abs(summary.netBalance) < 0.005) {
    balanceClass = "settled";
    balanceText = "Settled up";
  } else if (summary.netBalance > 0) {
    balanceClass = "positive";
    balanceText = `+$${summary.netBalance.toFixed(2)} owed to you`;
  } else {
    balanceClass = "negative";
    balanceText = `-$${Math.abs(summary.netBalance).toFixed(2)} you owe`;
  }

  return `
    <div class="trip-history-card" data-trip-id="${trip.id}">
      <div class="trip-history-thumb" style="background:${trip.cover}"></div>
      <div class="trip-history-body">
        <p class="trip-history-name">${trip.name}</p>
        <p class="trip-history-meta">${trip.location} · ${trip.dateRange}</p>
        <div class="trip-history-footer">
          ${avatarStackHTML(trip.people, 4)}
          <span class="trip-history-spend">$${summary.totalSpent.toFixed(
            2
          )} total</span>
        </div>
        <span class="trip-history-balance ${balanceClass}">${balanceText}</span>
      </div>
    </div>`;
}

function renderTripHistory() {
  const container = document.getElementById("trip-history-list");
  const pastTrips = state.trips.filter((t) => t.status === "past");
  if (!pastTrips.length) {
    container.innerHTML = `<p class="empty-row">No past trips yet.</p>`;
    return;
  }
  container.innerHTML = pastTrips.map(tripHistoryCardHTML).join("");

  container.querySelectorAll("[data-trip-id]").forEach((card) => {
    card.addEventListener("click", () => {
      renderCurrentTrip(card.dataset.tripId);
      showScreen("current-trip");
    });
  });
}

let homeFilter = "all";

function tripCardGroupHTML(trips) {
  if (!trips.length) return "";
  return `<div class="trip-card-group">${trips
    .map(regularCardHTML)
    .join("")}</div>`;
}

function renderHome() {
  const ongoing = state.trips.filter((t) => t.status === "ongoing");
  const upcoming = state.trips.filter((t) => t.status === "upcoming");
  const past = state.trips.filter((t) => t.status === "past");

  const container = document.getElementById("home-trips-container");

  if (homeFilter === "all") {
    container.innerHTML = `
      <section class="trip-section">
        <h2 class="section-label">Ongoing</h2>
        ${
          ongoing.map(heroCardHTML).join("") ||
          `<p class="empty-row">No ongoing trips right now.</p>`
        }
      </section>
      <section class="trip-section">
        <h2 class="section-label">Upcoming</h2>
        ${
          tripCardGroupHTML(upcoming) ||
          `<p class="empty-row">Nothing planned yet.</p>`
        }
      </section>
      <section class="trip-section">
        <h2 class="section-label">Past</h2>
        ${
          tripCardGroupHTML(past) ||
          `<p class="empty-row">No past trips.</p>`
        }
      </section>`;
  } else if (homeFilter === "ongoing") {
    container.innerHTML = ongoing.length
      ? ongoing.map(heroCardHTML).join("")
      : `<p class="empty-row">No ongoing trips right now.</p>`;
  } else if (homeFilter === "upcoming") {
    container.innerHTML =
      tripCardGroupHTML(upcoming) ||
      `<p class="empty-row">Nothing planned yet.</p>`;
  } else if (homeFilter === "past") {
    container.innerHTML =
      tripCardGroupHTML(past) || `<p class="empty-row">No past trips yet.</p>`;
  }

  document.querySelectorAll("#screens [data-trip-id]").forEach((card) => {
    card.addEventListener("click", () => {
      renderCurrentTrip(card.dataset.tripId);
      showScreen("current-trip");
    });
  });

  document.querySelectorAll("#screens [data-poll-trip-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderPollsScreen(btn.dataset.pollTripId);
      showScreen("live-poll");
    });
  });

  document.querySelectorAll("#screens [data-hero-poll-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const trip = state.trips.find((t) => t.id === btn.dataset.heroPollId);
      if (!trip) return;
      currentTripId = trip.id;
      renderCurrentTrip(trip.id);
      resetCreatePollForm();
      showScreen("create-poll");
    });
  });

  document
    .querySelectorAll("#screens [data-hero-expense-id]")
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const trip = state.trips.find(
          (t) => t.id === btn.dataset.heroExpenseId
        );
        if (!trip) return;
        currentTripId = trip.id;
        renderCurrentTrip(trip.id);
        resetAddBillForm();
        showScreen("add-bill");
      });
    });
}

document.querySelectorAll("#home-filter-row [data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("#home-filter-row [data-filter]")
      .forEach((b) => b.classList.toggle("active", b === btn));
    homeFilter = btn.dataset.filter;
    renderHome();
  });
});

// ---------- Current Trip ----------
let currentTripId = null;
let selectedDayIndex = 0;

function dayCardHTML(day, index) {
  const classes = ["day-card"];
  if (day.state === "past") classes.push("past");
  if (index === selectedDayIndex) classes.push("selected");
  const shortLabel =
    day.dayLabel.split(" · ")[1] || `${day.weekdayShort} ${day.dateNum}`;
  return `
    <button type="button" class="${classes.join(" ")}" data-day-index="${index}">
      ${
        day.state === "today"
          ? '<span class="day-card-today-dot"></span>'
          : ""
      }
      <span class="day-card-label">${shortLabel}</span>
    </button>`;
}

const CAL_MOCK_NOW = "19:30"; // mock "current time" — just before dinner, matching the scenario

const TIME_BUCKETS = [
  { id: "morning", label: "Morning", startMin: 5 * 60 },
  { id: "afternoon", label: "Afternoon", startMin: 12 * 60 },
  { id: "evening", label: "Evening", startMin: 17 * 60 },
];

function timeToMinutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function minutesToTimeString(minutes) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// Anything before the first bucket's start (e.g. very early hours) is treated
// as a continuation of the previous night's Evening bucket.
function getTimeBucketIndex(minutes) {
  if (minutes < TIME_BUCKETS[0].startMin) return TIME_BUCKETS.length - 1;
  for (let i = TIME_BUCKETS.length - 1; i >= 0; i--) {
    if (minutes >= TIME_BUCKETS[i].startMin) return i;
  }
  return 0;
}

function timeBlockHTML(item, trip, itemIndex, isPast) {
  const timeLabel = item.endTime
    ? `${item.time}–${item.endTime}`
    : item.time;
  const votersHTML =
    item.participants && item.participants.length
      ? avatarStackHTML(
          item.participants.map((name) => findPerson(trip, name)),
          3
        )
      : "";
  const classes = ["time-block"];
  if (item.pending) classes.push("pending");
  if (item.participating === false) classes.push("not-joining");
  if (isPast) classes.push("past");
  return `
    <div class="${classes.join(" ")}" data-item-index="${itemIndex}" ${
    item.pending
      ? `data-pending="true" data-poll-id="${item.pollId || ""}"`
      : ""
  }>
      <span class="time-block-time">${timeLabel}</span>
      <div class="time-block-body">
        <p class="time-block-title">${item.title}</p>
        ${
          item.description
            ? `<p class="time-block-desc">${item.description}</p>`
            : ""
        }
        <div class="time-block-tags">
          ${
            item.pending
              ? `<span class="time-block-tag">● Poll in progress</span>`
              : ""
          }
          ${
            item.participating === false
              ? `<span class="time-block-tag">Not joining</span>`
              : ""
          }
          ${
            item.resolvedByPoll
              ? `<span class="time-block-tag">✓ Picked by poll</span>`
              : ""
          }
        </div>
        ${
          votersHTML
            ? `<div class="time-block-voters">${votersHTML}</div>`
            : ""
        }
      </div>
    </div>`;
}

function timeBucketSectionHTML(bucket, entries, trip, isNowBucket, isPastBucket) {
  const itemsHTML = entries.length
    ? entries
        .map((entry) =>
          timeBlockHTML(entry.item, trip, entry.itemIndex, isPastBucket)
        )
        .join("")
    : `<p class="empty-row">Nothing planned for this time.</p>`;
  return `
    <div class="time-bucket" ${isNowBucket ? 'data-now-bucket="true"' : ""}>
      <p class="time-bucket-label">${bucket.label}${
    isNowBucket ? " · Now" : ""
  }</p>
      <div class="time-bucket-items">
        ${itemsHTML}
      </div>
    </div>`;
}

function renderDayDetail(trip) {
  const day = trip.itinerary[selectedDayIndex];
  const container = document.getElementById("ct-day-detail");
  if (!day) {
    container.innerHTML = `<p class="empty-row">Select a day to see the plan.</p>`;
    return;
  }
  const nowBucketIndex =
    day.state === "today" ? getTimeBucketIndex(timeToMinutes(CAL_MOCK_NOW)) : -1;

  const buckets = TIME_BUCKETS.map(() => []);
  day.items.forEach((item, itemIndex) => {
    buckets[getTimeBucketIndex(timeToMinutes(item.time))].push({
      item,
      itemIndex,
    });
  });

  // Only sections fully before the current "now" bucket are faded — the
  // now section and every upcoming section stay fully visible.
  const sectionsHTML = TIME_BUCKETS.map((bucket, i) => {
    const sorted = buckets[i]
      .slice()
      .sort((a, b) => timeToMinutes(a.item.time) - timeToMinutes(b.item.time));
    const isPastBucket = nowBucketIndex !== -1 && i < nowBucketIndex;
    return timeBucketSectionHTML(bucket, sorted, trip, i === nowBucketIndex, isPastBucket);
  }).join("");

  container.innerHTML = `
    <div class="time-bucket-list ${day.state === "past" ? "past" : ""}">
      ${sectionsHTML}
    </div>`;

  container.querySelectorAll('[data-pending="true"]').forEach((el) => {
    el.addEventListener("click", () => {
      if (el.dataset.pollId) {
        renderPollsScreen(currentTripId);
        showScreen("live-poll");
      }
    });
  });

  container
    .querySelectorAll('.time-block:not([data-pending="true"])')
    .forEach((el) => {
      el.addEventListener("click", () => {
        openEventDetailModal(trip, selectedDayIndex, Number(el.dataset.itemIndex));
      });
    });
}

let eventEditTarget = null; // { tripId, dayIndex, itemIndex }

function updateEventEditSaveState() {
  const title = document.getElementById("event-edit-title").value.trim();
  const start = document.getElementById("event-edit-start").value;
  document.getElementById("event-edit-save-btn").disabled = !(title && start);
}

function getEventEditTripAndItem() {
  if (!eventEditTarget) return {};
  const trip = state.trips.find((t) => t.id === eventEditTarget.tripId);
  if (!trip) return {};
  const { dayIndex, itemIndex } = eventEditTarget;
  const item = trip.itinerary[dayIndex].items[itemIndex];
  return { trip, item };
}

function renderEventDetailView(trip, item) {
  document.getElementById("event-detail-modal-title").textContent = item.title;
  document.getElementById("event-detail-view-time").textContent = item.endTime
    ? `${item.time} – ${item.endTime}`
    : item.time;

  const descEl = document.getElementById("event-detail-view-description");
  if (item.description) {
    descEl.textContent = item.description;
    descEl.classList.remove("hidden");
  } else {
    descEl.classList.add("hidden");
  }

  const people = (item.participants || []).map((name) => findPerson(trip, name));
  document.getElementById("event-detail-view-participants").innerHTML = people.length
    ? people
        .map(
          (p) => `
        <div class="bill-detail-share-row">
          <div class="avatar" style="background:${p.color}">${p.initials}</div>
          <span class="bill-detail-share-name">${p.name}</span>
        </div>`
        )
        .join("")
    : `<p class="empty-row">No one added yet.</p>`;
}

function populateEventEditForm(trip, item) {
  document.getElementById("event-detail-modal-title").textContent = "Edit plan";

  document.getElementById("event-edit-title").value = item.title;
  document.getElementById("event-edit-description").value =
    item.description || "";
  document.getElementById("event-edit-start").value = item.time || "";
  document.getElementById("event-edit-end").value = item.endTime || "";

  document.getElementById("event-edit-participants").innerHTML = trip.people
    .map(
      (p) =>
        `<button type="button" class="chip event-edit-chip ${
          item.participants && item.participants.includes(p.name)
            ? "chip-organizer"
            : ""
        }" data-person="${p.name}">${p.name}</button>`
    )
    .join("");

  document.querySelectorAll(".event-edit-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("chip-organizer");
    });
  });

  updateEventEditSaveState();
}

function setEventModalMode(mode, trip, item) {
  const viewEl = document.getElementById("event-detail-view");
  const formEl = document.getElementById("event-detail-edit-form");
  const editBtn = document.getElementById("event-detail-edit-btn");
  if (mode === "view") {
    renderEventDetailView(trip, item);
    viewEl.classList.remove("hidden");
    formEl.classList.add("hidden");
    editBtn.classList.remove("hidden");
  } else {
    populateEventEditForm(trip, item);
    viewEl.classList.add("hidden");
    formEl.classList.remove("hidden");
    editBtn.classList.add("hidden");
  }
}

function openEventDetailModal(trip, dayIndex, itemIndex) {
  const item = trip.itinerary[dayIndex].items[itemIndex];
  if (!item) return;
  eventEditTarget = { tripId: trip.id, dayIndex, itemIndex };

  setEventModalMode("view", trip, item);
  document.getElementById("event-detail-modal").classList.remove("hidden");
}

function closeEventDetailModal() {
  document.getElementById("event-detail-modal").classList.add("hidden");
  eventEditTarget = null;
}

document
  .getElementById("event-detail-modal-close")
  .addEventListener("click", closeEventDetailModal);

document
  .getElementById("event-detail-edit-btn")
  .addEventListener("click", () => {
    const { trip, item } = getEventEditTripAndItem();
    if (!trip || !item) return;
    setEventModalMode("edit", trip, item);
  });

document
  .getElementById("event-edit-cancel-btn")
  .addEventListener("click", () => {
    const { trip, item } = getEventEditTripAndItem();
    if (trip && item) {
      setEventModalMode("view", trip, item);
    } else {
      closeEventDetailModal();
    }
  });

document
  .getElementById("event-detail-modal")
  .addEventListener("click", (e) => {
    if (e.target.id === "event-detail-modal") closeEventDetailModal();
  });

document
  .getElementById("event-edit-title")
  .addEventListener("input", updateEventEditSaveState);

document
  .getElementById("event-edit-start")
  .addEventListener("input", updateEventEditSaveState);

document.getElementById("event-edit-save-btn").addEventListener("click", () => {
  const { trip, item } = getEventEditTripAndItem();
  if (!trip || !item) return;

  const title = document.getElementById("event-edit-title").value.trim();
  const description = document
    .getElementById("event-edit-description")
    .value.trim();
  const start = document.getElementById("event-edit-start").value;
  const end = document.getElementById("event-edit-end").value;
  if (!title || !start) return;
  const selectedPeople = Array.from(
    document.querySelectorAll(".event-edit-chip.chip-organizer")
  ).map((chip) => chip.dataset.person);

  item.title = title;
  item.description = description;
  item.time = start;
  if (end) {
    item.endTime = end;
  } else {
    delete item.endTime;
  }
  item.participants = selectedPeople;
  item.participating = selectedPeople.includes("Ari (you)");

  logActivity("Ari (you)", trip, `Updated "${title}" details.`, {
    type: "trip",
  });

  closeEventDetailModal();
  renderDayDetail(trip);
});

function renderItinerary(trip) {
  const selectorEl = document.getElementById("ct-day-selector");
  const detailEl = document.getElementById("ct-day-detail");

  if (!trip.itinerary || !trip.itinerary.length) {
    selectorEl.innerHTML = "";
    detailEl.innerHTML = `<p class="empty-row">Itinerary will appear here once the trip is underway.</p>`;
    return;
  }

  selectorEl.innerHTML = trip.itinerary
    .map((day, i) => dayCardHTML(day, i))
    .join("");

  selectorEl.querySelectorAll(".day-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedDayIndex = Number(btn.dataset.dayIndex);
      renderItinerary(trip);
    });
  });

  renderDayDetail(trip);
}

function bookingCardHTML(b, index) {
  return `
    <div class="booking-card" role="button" tabindex="0" data-booking-index="${index}">
      <span class="booking-icon">${b.icon}</span>
      <div class="booking-text">
        <p class="booking-title">${b.title}</p>
        ${b.meta ? `<p class="booking-meta">${b.meta}</p>` : ""}
        ${
          b.confirmation
            ? `<p class="booking-confirmation">Confirmation: ${b.confirmation}</p>`
            : ""
        }
      </div>
      <span class="chevron">›</span>
    </div>`;
}

// ---------- Booking detail (view / edit / delete) ----------
let bookingDetailTarget = null; // { tripId, index }
let bookingEditIcon = null;

function getBookingDetailTarget() {
  if (!bookingDetailTarget) return {};
  const trip = state.trips.find((t) => t.id === bookingDetailTarget.tripId);
  if (!trip) return {};
  const booking = (trip.bookings || [])[bookingDetailTarget.index];
  return { trip, booking };
}

function renderBookingDetailView(booking) {
  document.getElementById("booking-detail-icon").textContent = booking.icon;
  document.getElementById("booking-detail-title").textContent = booking.title;
  document.getElementById("booking-detail-meta").textContent =
    booking.meta || "No additional details.";

  const confEl = document.getElementById("booking-detail-confirmation");
  if (booking.confirmation) {
    confEl.textContent = `Confirmation: ${booking.confirmation}`;
    confEl.classList.remove("hidden");
  } else {
    confEl.classList.add("hidden");
  }
}

function updateBookingEditSaveState() {
  const title = document.getElementById("booking-edit-title").value.trim();
  document.getElementById("booking-edit-save-btn").disabled = !title;
}

function populateBookingEditForm(booking) {
  bookingEditIcon = booking.icon;
  renderBookingEditIconPicker();
  document.getElementById("booking-edit-title").value = booking.title;
  document.getElementById("booking-edit-meta").value = booking.meta || "";
  document.getElementById("booking-edit-confirmation").value =
    booking.confirmation || "";
  updateBookingEditSaveState();
}

function setBookingModalMode(mode, booking) {
  const viewEl = document.getElementById("booking-detail-view");
  const formEl = document.getElementById("booking-detail-edit-form");
  const confirmEl = document.getElementById("booking-detail-confirm");

  viewEl.classList.add("hidden");
  formEl.classList.add("hidden");
  confirmEl.classList.add("hidden");

  if (mode === "view") {
    renderBookingDetailView(booking);
    viewEl.classList.remove("hidden");
  } else if (mode === "edit") {
    populateBookingEditForm(booking);
    formEl.classList.remove("hidden");
  } else if (mode === "confirm-delete") {
    document.getElementById(
      "booking-detail-confirm-desc"
    ).textContent = `Remove "${booking.title}" from your bookings? This can't be undone.`;
    confirmEl.classList.remove("hidden");
  }
}

function showBookingDetailModal(tripId, index) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  const booking = (trip.bookings || [])[index];
  if (!booking) return;
  bookingDetailTarget = { tripId, index };
  setBookingModalMode("view", booking);
  document.getElementById("booking-detail-modal").classList.remove("hidden");
}

function closeBookingDetailModal() {
  document.getElementById("booking-detail-modal").classList.add("hidden");
  bookingDetailTarget = null;
}

document
  .getElementById("booking-detail-modal-close")
  .addEventListener("click", closeBookingDetailModal);

document
  .getElementById("booking-detail-modal")
  .addEventListener("click", (e) => {
    if (e.target.id === "booking-detail-modal") closeBookingDetailModal();
  });

document
  .getElementById("booking-detail-edit-btn")
  .addEventListener("click", () => {
    const { booking } = getBookingDetailTarget();
    if (!booking) return;
    setBookingModalMode("edit", booking);
  });

document
  .getElementById("booking-edit-cancel-btn")
  .addEventListener("click", () => {
    const { booking } = getBookingDetailTarget();
    if (booking) {
      setBookingModalMode("view", booking);
    } else {
      closeBookingDetailModal();
    }
  });

document
  .getElementById("booking-edit-title")
  .addEventListener("input", updateBookingEditSaveState);

document
  .getElementById("booking-edit-save-btn")
  .addEventListener("click", () => {
    const { trip, booking } = getBookingDetailTarget();
    if (!trip || !booking) return;
    const title = document.getElementById("booking-edit-title").value.trim();
    const meta = document.getElementById("booking-edit-meta").value.trim();
    const confirmation = document
      .getElementById("booking-edit-confirmation")
      .value.trim();
    if (!title) return;

    booking.icon = bookingEditIcon;
    booking.title = title;
    booking.meta = meta;
    booking.confirmation = confirmation;

    logActivity("Ari (you)", trip, `Updated booking "${title}".`, {
      type: "trip",
    });

    setBookingModalMode("view", booking);
    renderBookings(trip);
  });

document
  .getElementById("booking-detail-delete-btn")
  .addEventListener("click", () => {
    const { booking } = getBookingDetailTarget();
    if (!booking) return;
    setBookingModalMode("confirm-delete", booking);
  });

document
  .getElementById("booking-confirm-cancel-btn")
  .addEventListener("click", () => {
    const { booking } = getBookingDetailTarget();
    if (booking) {
      setBookingModalMode("view", booking);
    } else {
      closeBookingDetailModal();
    }
  });

document
  .getElementById("booking-confirm-delete-btn")
  .addEventListener("click", () => {
    const { trip, booking } = getBookingDetailTarget();
    if (!trip || !booking) return;
    const index = bookingDetailTarget.index;
    trip.bookings.splice(index, 1);
    logActivity("Ari (you)", trip, `Removed booking "${booking.title}".`, {
      type: "trip",
    });
    closeBookingDetailModal();
    renderBookings(trip);
  });

function wireNewBookingButton(trip, container) {
  const btn = container.querySelector("#ct-new-booking-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      openAddBookingModal(trip.id);
    });
  }
}

function renderBookings(trip) {
  const container = document.getElementById("ct-bookings");
  const bookings = trip.bookings || [];
  const addRowHTML = `
    <div class="booking-add-row">
      <button type="button" class="link-btn" id="ct-new-booking-btn">+ New booking</button>
    </div>`;

  if (!bookings.length) {
    container.innerHTML = `${addRowHTML}<p class="empty-row">No bookings added yet.</p>`;
    wireNewBookingButton(trip, container);
    return;
  }

  container.innerHTML = `${addRowHTML}${bookings
    .map((b, i) => bookingCardHTML(b, i))
    .join("")}`;

  container.querySelectorAll("[data-booking-index]").forEach((card) => {
    card.addEventListener("click", () => {
      showBookingDetailModal(trip.id, Number(card.dataset.bookingIndex));
    });
  });

  wireNewBookingButton(trip, container);
}

// ---------- Add booking ----------
const BOOKING_ICON_OPTIONS = ["✈️", "🏨", "🚗", "🎟️", "🍽️", "🚆", "⛴️", "📋"];
let bookingAddIcon = BOOKING_ICON_OPTIONS[0];
let bookingAddTripId = null;

function renderIconPicker(containerId, selectedIcon, onSelect) {
  const container = document.getElementById(containerId);
  container.innerHTML = BOOKING_ICON_OPTIONS.map(
    (icon) =>
      `<button type="button" class="chip booking-icon-chip ${
        icon === selectedIcon ? "chip-organizer" : ""
      }" data-icon="${icon}">${icon}</button>`
  ).join("");

  container.querySelectorAll(".booking-icon-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      onSelect(chip.dataset.icon);
    });
  });
}

function renderBookingIconPicker() {
  renderIconPicker("booking-add-icon-row", bookingAddIcon, (icon) => {
    bookingAddIcon = icon;
    renderBookingIconPicker();
  });
}

function renderBookingEditIconPicker() {
  renderIconPicker("booking-edit-icon-row", bookingEditIcon, (icon) => {
    bookingEditIcon = icon;
    renderBookingEditIconPicker();
  });
}

function updateBookingAddSaveState() {
  const title = document.getElementById("booking-add-title").value.trim();
  document.getElementById("booking-add-save-btn").disabled = !title;
}

function resetAddBookingForm() {
  bookingAddIcon = BOOKING_ICON_OPTIONS[0];
  document.getElementById("booking-add-title").value = "";
  document.getElementById("booking-add-meta").value = "";
  document.getElementById("booking-add-confirmation").value = "";
  renderBookingIconPicker();
  updateBookingAddSaveState();
}

function openAddBookingModal(tripId) {
  bookingAddTripId = tripId;
  resetAddBookingForm();
  document.getElementById("booking-add-modal").classList.remove("hidden");
}

function closeAddBookingModal() {
  document.getElementById("booking-add-modal").classList.add("hidden");
  bookingAddTripId = null;
}

document
  .getElementById("booking-add-modal-close")
  .addEventListener("click", closeAddBookingModal);

document
  .getElementById("booking-add-cancel-btn")
  .addEventListener("click", closeAddBookingModal);

document.getElementById("booking-add-modal").addEventListener("click", (e) => {
  if (e.target.id === "booking-add-modal") closeAddBookingModal();
});

document
  .getElementById("booking-add-title")
  .addEventListener("input", updateBookingAddSaveState);

document.getElementById("booking-add-save-btn").addEventListener("click", () => {
  const trip = state.trips.find((t) => t.id === bookingAddTripId);
  if (!trip) return;
  const title = document.getElementById("booking-add-title").value.trim();
  const meta = document.getElementById("booking-add-meta").value.trim();
  const confirmation = document
    .getElementById("booking-add-confirmation")
    .value.trim();
  if (!title) return;

  if (!trip.bookings) trip.bookings = [];
  trip.bookings.push({
    icon: bookingAddIcon,
    title,
    meta,
    confirmation,
  });

  logActivity("Ari (you)", trip, `Added booking "${title}".`, {
    type: "trip",
  });

  closeAddBookingModal();
  renderBookings(trip);
});

document.querySelectorAll("#ct-detail-tabs [data-detail-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("#ct-detail-tabs [data-detail-tab]")
      .forEach((b) => b.classList.toggle("active", b === btn));
    const tab = btn.dataset.detailTab;
    document
      .getElementById("ct-itinerary")
      .classList.toggle("hidden", tab !== "itinerary");
    document
      .getElementById("ct-bookings")
      .classList.toggle("hidden", tab !== "bookings");
    document
      .getElementById("ct-expense")
      .classList.toggle("hidden", tab !== "expense");
  });
});

function pollOptionPct(poll, opt) {
  const total = poll.options.reduce((sum, o) => sum + o.voters.length, 0);
  return total ? Math.round((opt.voters.length / total) * 100) : 0;
}

function pollDeadlineText(poll, trip) {
  const votedCount = new Set(poll.options.flatMap((o) => o.voters)).size;
  const totalCount = trip.people.length;
  return `Voting closes ${poll.endsAtLabel} · ${votedCount} of ${totalCount} voted`;
}

function pollScheduleText(trip, poll) {
  if (poll.dayIndex === undefined || poll.dayIndex === null || !poll.startTime)
    return "";
  const day = trip.itinerary && trip.itinerary[poll.dayIndex];
  if (!day) return "";
  const timeLabel = poll.endTime
    ? `${poll.startTime}–${poll.endTime}`
    : poll.startTime;
  return `${day.weekdayShort} ${day.dateNum} · ${timeLabel}`;
}

function computePollDeadlineTime(startTime, offsetMinutes) {
  const startMin = timeToMinutes(startTime);
  const deadlineMin = (((startMin - offsetMinutes) % 1440) + 1440) % 1440;
  return minutesToTimeString(deadlineMin);
}

function formatTimeLabel12h(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function formatTimeLabel24h(label12h) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(label12h);
  if (!match) return label12h;
  let hour = Number(match[1]) % 12;
  if (/PM/i.test(match[3])) hour += 12;
  return `${String(hour).padStart(2, "0")}:${match[2]}`;
}

function pollSummaryCardHTML(trip, poll) {
  const scheduleText = pollScheduleText(trip, poll);
  const deadlineText = `Voting closes ${formatTimeLabel24h(poll.endsAtLabel)}`;
  const headerLine = [scheduleText, deadlineText].filter(Boolean).join(" · ");
  return `
    <div class="poll-block">
      <div class="poll-block-header">
        <div class="poll-block-heading">
          <h2 class="poll-block-title">${poll.title}</h2>
          ${
            headerLine
              ? `<p class="poll-block-schedule">${headerLine}</p>`
              : ""
          }
        </div>
        ${
          poll.anonymous
            ? '<span class="poll-anon-tag">Anonymous</span>'
            : ""
        }
      </div>
      <div class="poll-vote-text-list">
        ${poll.options
          .map((opt, i) => pollVoteTextRowHTML(trip, poll, opt, i))
          .join("")}
      </div>
      <button type="button" class="poll-view-details-btn" data-view-poll-details="${poll.id}">
        View details before voting
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path fill="none" stroke="currentColor" stroke-linecap="square" stroke-width="2" d="m13 17.5l5.5-5.5L13 6.5m4.25 5.5h-13"/></svg>
      </button>
    </div>`;
}

// Newest-created poll first, oldest last.
function getActivePolls(trip) {
  return (trip.polls || [])
    .filter((p) => p.status !== "finished")
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

function renderPollsSummary(trip) {
  const container = document.getElementById("ct-polls");
  const activePolls = getActivePolls(trip);
  if (!activePolls.length) {
    container.innerHTML = `<p class="empty-row">No active polls.</p>`;
    return;
  }
  container.innerHTML = activePolls
    .map((poll) => pollSummaryCardHTML(trip, poll))
    .join("");

  container.querySelectorAll(".poll-vote-text-row").forEach((row) => {
    row.addEventListener("click", () => {
      castVote(row.dataset.pollId, Number(row.dataset.optionIndex));
      renderPollsSummary(trip);
    });
  });

  container.querySelectorAll("[data-view-poll-details]").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderPollsScreen(trip.id);
      showScreen("live-poll");
    });
  });
}

function renderPeople(trip) {
  document.getElementById("ct-people").innerHTML = `
    <div class="people-row-card" id="ct-people-card" aria-label="${
      trip.people.length
    } people on this trip">
      ${avatarStackHTML(trip.people)}
      <span class="chevron chevron-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m14 7l-5 5l5 5"/></svg></span>
    </div>`;
  document.getElementById("ct-people-card").addEventListener("click", () => {
    renderPeopleList(currentTripId);
    showScreen("people-list");
  });
}

function calcStepBillHTML(stepNumber, bill) {
  const youPaid = bill.paidBy === "Ari (you)";
  const youInSplit = bill.splitAmong.includes("Ari (you)");
  const isEqual = !bill.splitMethod || bill.splitMethod === "equal";
  const methodNote =
    bill.splitMethod === "percentage"
      ? "by percentage"
      : bill.splitMethod === "exclude"
      ? "excluding some items"
      : "custom amounts";
  const splitLabel = isEqual
    ? `split ${bill.splitAmong.length} ways ($${(
        bill.amount / bill.splitAmong.length
      ).toFixed(2)} each)`
    : `split ${bill.splitAmong.length} ways (${methodNote})`;
  return `
    <div class="calc-step">
      <p class="calc-step-title">${stepNumber}. ${bill.title}</p>
      <p class="calc-step-detail">Total $${bill.amount.toFixed(
        2
      )} · paid by ${bill.paidBy} · ${splitLabel}</p>
      ${
        youPaid
          ? `<p class="calc-step-you">✓ You paid the full $${bill.amount.toFixed(
              2
            )}</p>`
          : ""
      }
      ${
        youInSplit
          ? `<p class="calc-step-you">Your share: $${getBillShare(
              bill,
              "Ari (you)"
            ).toFixed(2)}</p>`
          : `<p class="calc-step-you faint">You weren't part of this split</p>`
      }
    </div>`;
}

function calcStepPaymentHTML(stepNumber, payment) {
  return `
    <div class="calc-step">
      <p class="calc-step-title">${stepNumber}. Direct payment</p>
      <p class="calc-step-detail">${payment.from} paid ${
    payment.to
  } $${payment.amount.toFixed(2)}</p>
    </div>`;
}

function showCalcDetailsModal(trip, summary) {
  const allBills = (trip.expenses && trip.expenses.bills) || [];
  const payments = (trip.expenses && trip.expenses.payments) || [];
  const relevantBills = allBills.filter(
    (b) => b.paidBy === "Ari (you)" || b.splitAmong.includes("Ari (you)")
  );

  let youPaid = 0;
  let yourShare = 0;
  relevantBills.forEach((bill) => {
    if (bill.paidBy === "Ari (you)") youPaid += bill.amount;
    if (bill.splitAmong.includes("Ari (you)")) {
      yourShare += getBillShare(bill, "Ari (you)");
    }
  });

  let settledByYou = 0;
  const relevantPayments = payments.filter((p) => p.from === "Ari (you)");
  relevantPayments.forEach((p) => {
    settledByYou += p.amount;
  });

  let stepNumber = 0;
  const billStepsHTML = relevantBills.length
    ? relevantBills
        .map((b) => calcStepBillHTML((stepNumber += 1), b))
        .join("")
    : `<p class="empty-row">No bills logged yet.</p>`;
  const paymentStepsHTML = relevantPayments
    .map((p) => calcStepPaymentHTML((stepNumber += 1), p))
    .join("");

  const netLabel =
    Math.abs(summary.netBalance) < 0.005
      ? "$0.00 (settled)"
      : `${summary.netBalance > 0 ? "+" : "-"}$${Math.abs(
          summary.netBalance
        ).toFixed(2)}`;

  document.getElementById("calc-details-modal-body").innerHTML = `
    <p class="calc-modal-intro">Every bill that affects your balance, step by step:</p>
    ${billStepsHTML}
    ${paymentStepsHTML}
    <div class="calc-summary">
      <div class="calc-summary-row">
        <span>Total you paid</span>
        <span>$${youPaid.toFixed(2)}</span>
      </div>
      <div class="calc-summary-row">
        <span>Your fair share of everything you're split into</span>
        <span>$${yourShare.toFixed(2)}</span>
      </div>
      ${
        settledByYou > 0.005
          ? `<div class="calc-summary-row">
        <span>Already settled directly</span>
        <span>$${settledByYou.toFixed(2)}</span>
      </div>`
          : ""
      }
      <div class="calc-summary-row calc-summary-total">
        <span>Net balance</span>
        <span>${netLabel}</span>
      </div>
    </div>
    <p class="calc-modal-note">The "who owes who" rows shown on the Expense tab are then consolidated across everyone on the trip to minimize the number of payments needed — this is the math behind your number before that simplification.</p>
  `;

  document.getElementById("calc-details-modal").classList.remove("hidden");
}

function hideCalcDetailsModal() {
  document.getElementById("calc-details-modal").classList.add("hidden");
}

document
  .getElementById("calc-details-modal-close")
  .addEventListener("click", hideCalcDetailsModal);

document
  .getElementById("calc-details-modal")
  .addEventListener("click", (e) => {
    if (e.target.id === "calc-details-modal") hideCalcDetailsModal();
  });

function showBillDetailModal(trip, bill) {
  const imageEl = document.getElementById("bill-detail-image");
  if (bill.image) {
    imageEl.style.background = bill.image;
    imageEl.classList.remove("hidden");
  } else {
    imageEl.classList.add("hidden");
  }

  document.getElementById("bill-detail-title").textContent = bill.title;

  const payer = findPerson(trip, bill.paidBy);
  const dateLabel = bill.date
    ? new Date(`${bill.date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;
  const metaParts = [
    `$${bill.amount.toFixed(2)} total`,
    `Paid by ${payer.name}`,
  ];
  if (dateLabel) metaParts.push(dateLabel);
  document.getElementById("bill-detail-meta").textContent =
    metaParts.join(" · ");

  const methodLabel =
    {
      equal: "Split equally",
      custom: "Custom amounts",
      percentage: "Split by percentage",
      exclude: "Exclude amount",
    }[bill.splitMethod || "equal"] || "Split equally";

  const excludeItemsBreakdownHTML =
    bill.splitMethod === "exclude" &&
    bill.excludeItems &&
    bill.excludeItems.length
      ? bill.excludeItems
          .map((ex) => {
            const names = ex.excludedPeople
              .map((person) => findPerson(trip, person).name)
              .join(", ");
            return `
            <div class="bill-detail-line-item">
              <p class="bill-detail-line-item-title">${ex.name} — $${ex.amount.toFixed(
              2
            )}</p>
              <p class="bill-detail-line-item-shared">${
                names ? `Excludes ${names}` : "No one excluded"
              }</p>
            </div>`;
          })
          .join("")
      : "";

  const sharesHTML = bill.splitAmong
    .map((person) => {
      const p = findPerson(trip, person);
      const share = getBillShare(bill, person);
      return `
        <div class="bill-detail-share-row">
          <div class="avatar" style="background:${p.color}">${
        p.initials
      }</div>
          <span class="bill-detail-share-name">${person}</span>
          <span class="bill-detail-share-amount">$${share.toFixed(2)}</span>
        </div>`;
    })
    .join("");

  document.getElementById("bill-detail-shares").innerHTML = `
    <p class="bill-detail-method">${methodLabel}</p>
    ${excludeItemsBreakdownHTML}
    ${sharesHTML}
  `;

  const descEl = document.getElementById("bill-detail-desc");
  if (bill.description) {
    descEl.textContent = bill.description;
    descEl.classList.remove("hidden");
  } else {
    descEl.classList.add("hidden");
  }

  document.getElementById("bill-detail-modal").classList.remove("hidden");
}

function hideBillDetailModal() {
  document.getElementById("bill-detail-modal").classList.add("hidden");
}

document
  .getElementById("bill-detail-modal-close")
  .addEventListener("click", hideBillDetailModal);

document
  .getElementById("bill-detail-modal")
  .addEventListener("click", (e) => {
    if (e.target.id === "bill-detail-modal") hideBillDetailModal();
  });

function renderExpenseTab(trip) {
  const container = document.getElementById("ct-expense");
  const summary = computeExpenseSummary(trip);

  let balanceText, balanceLabel, balanceClass;
  if (Math.abs(summary.netBalance) < 0.005) {
    balanceText = "$0.00";
    balanceLabel = "Settled";
    balanceClass = "";
  } else if (summary.netBalance > 0) {
    balanceText = `+$${summary.netBalance.toFixed(2)}`;
    balanceLabel = "Net positive · others owe you";
    balanceClass = "positive";
  } else {
    balanceText = `-$${Math.abs(summary.netBalance).toFixed(2)}`;
    balanceLabel = "Net negative · you owe overall";
    balanceClass = "negative";
  }

  const avgPerPerson = summary.totalSpent / (trip.people.length || 1);

  // owedToMe and toPay are shown independently (not based on the overall
  // net sign) because owedToMe − toPay = netBalance by definition — hiding
  // either side whenever the other is non-empty would make the rows shown
  // not add up to the headline balance.
  let balanceRowsHTML = "";
  if (summary.toPay.length) {
    balanceRowsHTML += `
      <section class="trip-section">
        <h2 class="section-label">Who to pay</h2>
        ${summary.toPay
          .map((o) => expensePersonRowHTML(trip, o, "pay"))
          .join("")}
      </section>`;
  }
  if (summary.owedToMe.length) {
    balanceRowsHTML += `
      <section class="trip-section">
        <h2 class="section-label">Who owes me</h2>
        ${summary.owedToMe
          .map((o) => expensePersonRowHTML(trip, o, "owed"))
          .join("")}
      </section>`;
  }

  container.innerHTML = `
    <div class="balance-card ${balanceClass}">
      <p class="balance-amount">${balanceText}</p>
      <p class="balance-label">${balanceLabel}</p>
      <div class="balance-substat">
        <span class="balance-substat-label">Average cost per person on this trip</span>
        <span class="balance-substat-value">$${avgPerPerson.toFixed(
          2
        )} <span class="balance-substat-total">($${summary.totalSpent.toFixed(
    2
  )} group total)</span></span>
      </div>
      <button type="button" class="calc-details-toggle" id="calc-details-toggle">Calculation details</button>
    </div>

    ${balanceRowsHTML}

    <button type="button" class="primary-btn" id="ct-add-bill-btn">+ Add a bill</button>

    <section class="trip-section bill-history-section">
      <h2 class="section-label">Bill history</h2>
      ${
        summary.bills.length
          ? summary.bills.map((b) => billHistoryRowHTML(trip, b)).join("")
          : `<p class="empty-row">No bills logged yet.</p>`
      }
    </section>
  `;

  document
    .getElementById("calc-details-toggle")
    .addEventListener("click", () => {
      showCalcDetailsModal(trip, summary);
    });

  container.querySelectorAll("[data-pay-person]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openPaymentScreen(
        btn.dataset.payPerson,
        parseFloat(btn.dataset.payAmount)
      );
    });
  });

  container.querySelectorAll("[data-bill-id]").forEach((row) => {
    row.addEventListener("click", () => {
      const bill = summary.bills.find((b) => b.id === row.dataset.billId);
      if (bill) showBillDetailModal(trip, bill);
    });
  });

  document.getElementById("ct-add-bill-btn").addEventListener("click", () => {
    resetAddBillForm();
    showScreen("add-bill");
  });
}

function returnToExpenseTab(tripId) {
  renderCurrentTrip(tripId || currentTripId);
  document
    .querySelectorAll("#ct-detail-tabs [data-detail-tab]")
    .forEach((b) =>
      b.classList.toggle("active", b.dataset.detailTab === "expense")
    );
  document.getElementById("ct-itinerary").classList.add("hidden");
  document.getElementById("ct-bookings").classList.add("hidden");
  document.getElementById("ct-expense").classList.remove("hidden");
  showScreen("current-trip");
}

function renderCurrentTrip(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  currentTripId = tripId;
  document.querySelector('[data-screen="current-trip"]').dataset.tripStatus =
    trip.status;
  document.getElementById("ct-name").textContent = trip.name;
  const { range: ctDateRange } = splitDateRange(trip.dateRange);
  document.getElementById("ct-location").textContent =
    `${trip.location} · ${ctDateRange}`;

  const todayIndex = (trip.itinerary || []).findIndex(
    (d) => d.state === "today"
  );
  selectedDayIndex = todayIndex !== -1 ? todayIndex : 0;

  document
    .querySelectorAll("#ct-detail-tabs [data-detail-tab]")
    .forEach((b) =>
      b.classList.toggle("active", b.dataset.detailTab === "itinerary")
    );
  document.getElementById("ct-itinerary").classList.remove("hidden");
  document.getElementById("ct-bookings").classList.add("hidden");
  document.getElementById("ct-expense").classList.add("hidden");

  renderItinerary(trip);
  renderBookings(trip);
  renderPollsSummary(trip);
  renderPeople(trip);
  renderExpenseTab(trip);
  scrollToCurrentActivity();
}

// The screen may still be display:none at this point (callers typically
// render before calling showScreen), so scrollIntoView would be a no-op.
// Defer to the next frame, after the screen has become visible.
function scrollToCurrentActivity() {
  requestAnimationFrame(() => {
    const nowBucket = document.querySelector(
      '.time-bucket[data-now-bucket="true"]'
    );
    if (!nowBucket) return;
    // Scroll only within the day-plan's own scroll container (not the
    // whole page) — compute the target's offset relative to it directly
    // instead of scrollIntoView, which would also drag the outer page.
    const container = nowBucket.closest(".time-bucket-list");
    if (!container) return;
    const target = nowBucket.querySelector(".time-block") || nowBucket;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const relativeTop = targetRect.top - containerRect.top + container.scrollTop;
    const scrollTarget = Math.max(relativeTop - 16, 0);
    container.scrollTo({ top: scrollTarget, behavior: "smooth" });
  });
}

document.getElementById("current-trip-back").addEventListener("click", () => {
  // Current Trip is reachable from several places (Home, notifications,
  // people list, etc.) — its back button always returns to Home rather
  // than wherever the user came from, unlike goBack()'s usual history-based
  // behavior elsewhere in the app.
  renderHome();
  showScreen("home");
});

document.getElementById("ct-new-poll-btn").addEventListener("click", () => {
  resetCreatePollForm();
  showScreen("create-poll");
});

// ---------- Shared notification screen ----------
let notificationDoneHandler = () => showScreen("home");

function showNotification(message, onDone) {
  document.getElementById("notification-text").textContent = message;
  notificationDoneHandler = onDone;
  showScreen("invite-notification");
}

document
  .getElementById("notification-done-btn")
  .addEventListener("click", () => notificationDoneHandler());

// ---------- People list / Add contact / Invite notification ----------
function personRowHTML(person) {
  const deletable = person.role !== "organizer" && !person.isYou;
  return `
    <div class="person-row">
      <div class="avatar" style="background:${person.color}">${
    person.initials
  }</div>
      <div class="person-row-text">
        <p class="person-name">${person.name}</p>
        <p class="person-role">${
          person.role === "organizer" ? "Organizer" : "Participant"
        }</p>
      </div>
      ${
        deletable
          ? `<button type="button" class="person-delete-btn" data-delete-person="${person.name}" aria-label="Remove ${person.name}">🗑️</button>`
          : ""
      }
    </div>`;
}

function renderPeopleList(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  const organizer = trip.people.find((p) => p.role === "organizer");
  const participants = trip.people.filter((p) => p.role !== "organizer");

  document.getElementById("people-list-trip-name").textContent = trip.name;
  document.getElementById("organizer-row").innerHTML = organizer
    ? personRowHTML(organizer)
    : `<p class="empty-row">No organizer assigned.</p>`;
  document.getElementById("participants-rows").innerHTML =
    participants.map(personRowHTML).join("") ||
    `<p class="empty-row">No participants yet.</p>`;

  document
    .getElementById("participants-rows")
    .querySelectorAll("[data-delete-person]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        openDeletePersonModal(tripId, btn.dataset.deletePerson);
      });
    });
}

// ---------- Generic confirm-delete modal ----------
let pendingDeleteConfirm = null;

function openConfirmDeleteModal(title, message, onConfirm) {
  pendingDeleteConfirm = onConfirm;
  document.getElementById("confirm-delete-title").textContent = title;
  document.getElementById("confirm-delete-desc").textContent = message;
  document.getElementById("confirm-delete-modal").classList.remove("hidden");
}

function closeConfirmDeleteModal() {
  document.getElementById("confirm-delete-modal").classList.add("hidden");
  pendingDeleteConfirm = null;
}

document
  .getElementById("confirm-delete-modal-close")
  .addEventListener("click", closeConfirmDeleteModal);

document
  .getElementById("confirm-delete-cancel-btn")
  .addEventListener("click", closeConfirmDeleteModal);

document
  .getElementById("confirm-delete-modal")
  .addEventListener("click", (e) => {
    if (e.target.id === "confirm-delete-modal") closeConfirmDeleteModal();
  });

document
  .getElementById("confirm-delete-confirm-btn")
  .addEventListener("click", () => {
    const action = pendingDeleteConfirm;
    closeConfirmDeleteModal();
    if (action) action();
  });

function openDeletePersonModal(tripId, personName) {
  openConfirmDeleteModal(
    "Remove from trip?",
    `Remove ${personName} from this trip? This can't be undone.`,
    () => {
      const trip = state.trips.find((t) => t.id === tripId);
      if (!trip) return;
      trip.people = trip.people.filter((p) => p.name !== personName);
      logActivity("Ari (you)", trip, `Removed ${personName} from the trip.`, {
        type: "people",
      });
      renderPeopleList(trip.id);
    }
  );
}

function resetAddContactForm() {
  document.getElementById("ac-name-input").value = "";
  document.getElementById("ac-phone-input").value = "";
  document.getElementById("ac-email-input").value = "";
  document.getElementById("ac-confirm-btn").disabled = true;
}

function updateAddContactSubmitState() {
  const name = document.getElementById("ac-name-input").value.trim();
  const phone = document.getElementById("ac-phone-input").value.trim();
  document.getElementById("ac-confirm-btn").disabled = !(name && phone);
}

document
  .getElementById("people-list-back")
  .addEventListener("click", () => goBack("current-trip"));

document
  .getElementById("notifications-back")
  .addEventListener("click", () => goBack("home"));

document
  .getElementById("people-list-add-btn")
  .addEventListener("click", () => {
    resetAddContactForm();
    showScreen("add-contact");
  });

document.getElementById("add-contact-back").addEventListener("click", () => {
  goBack("people-list");
});

document
  .getElementById("ac-name-input")
  .addEventListener("input", updateAddContactSubmitState);
document
  .getElementById("ac-phone-input")
  .addEventListener("input", updateAddContactSubmitState);
document
  .getElementById("ac-email-input")
  .addEventListener("input", updateAddContactSubmitState);

document.getElementById("ac-confirm-btn").addEventListener("click", () => {
  const name = document.getElementById("ac-name-input").value.trim();
  const phone = document.getElementById("ac-phone-input").value.trim();
  const email = document.getElementById("ac-email-input").value.trim();
  if (!name || !phone) return;

  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;

  trip.people.push({
    name,
    role: "participant",
    initials: name.charAt(0).toUpperCase(),
    color: AVATAR_PALETTE[trip.people.length % AVATAR_PALETTE.length],
    phone,
    email: email || undefined,
  });

  resetAddContactForm();
  logActivity("Ari (you)", trip, `Invited ${name} to the trip.`, {
    type: "people",
  });
  showNotification(`You invited ${name} to ${trip.name}.`, () => {
    renderPeopleList(currentTripId);
    showScreen("people-list");
  });
});

// ---------- Poll flow ----------
const pollDraft = {
  options: [],
  anonymous: false,
  dayIndex: null,
};

const POLL_OPTION_IMAGE_CYCLE = [
  null,
  "linear-gradient(135deg, #F6C99A 0%, #E0784A 100%)",
  "linear-gradient(135deg, #9AC8F6 0%, #4A78C9 100%)",
  "linear-gradient(135deg, #B8E0B0 0%, #4A9E5C 100%)",
  "linear-gradient(135deg, #F6A9C9 0%, #C9508A 100%)",
  "linear-gradient(135deg, #D7C4F6 0%, #7A52C9 100%)",
];

function blankPollOption() {
  return { label: "", description: "", image: null };
}

function renderPollOptionsEditor() {
  const container = document.getElementById("poll-options-list");
  container.innerHTML = pollDraft.options
    .map(
      (opt, i) => `
      <div class="poll-option-editor-row">
        <button type="button" class="poll-option-image-btn" data-index="${i}" style="${
        opt.image ? `background:${opt.image}` : ""
      }" aria-label="Add image">${opt.image ? "" : "+ 🖼️"}</button>
        <div class="poll-option-editor-fields">
          <input type="text" class="text-input poll-option-label-input" data-index="${i}" placeholder="Option ${
        i + 1
      }" value="${opt.label.replace(/"/g, "&quot;")}" />
          <input type="text" class="text-input poll-option-desc-input" data-index="${i}" placeholder="Optional details" value="${opt.description.replace(
        /"/g,
        "&quot;"
      )}" />
        </div>
        ${
          pollDraft.options.length > 2
            ? `<button type="button" class="chip-remove poll-option-remove" data-index="${i}" aria-label="Remove option">×</button>`
            : ""
        }
      </div>`
    )
    .join("");

  container.querySelectorAll(".poll-option-image-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opt = pollDraft.options[Number(btn.dataset.index)];
      const currentIndex = POLL_OPTION_IMAGE_CYCLE.indexOf(opt.image);
      const nextIndex = (currentIndex + 1) % POLL_OPTION_IMAGE_CYCLE.length;
      opt.image = POLL_OPTION_IMAGE_CYCLE[nextIndex];
      renderPollOptionsEditor();
    });
  });
  container.querySelectorAll(".poll-option-label-input").forEach((input) => {
    input.addEventListener("input", () => {
      pollDraft.options[Number(input.dataset.index)].label = input.value;
      updateCreatePollSubmitState();
    });
  });
  container.querySelectorAll(".poll-option-desc-input").forEach((input) => {
    input.addEventListener("input", () => {
      pollDraft.options[Number(input.dataset.index)].description = input.value;
    });
  });
  container.querySelectorAll(".poll-option-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      pollDraft.options.splice(Number(btn.dataset.index), 1);
      renderPollOptionsEditor();
      updateCreatePollSubmitState();
    });
  });
}

function renderPollDayRow() {
  const trip = state.trips.find((t) => t.id === currentTripId);
  const days = trip && trip.itinerary ? trip.itinerary : [];
  const container = document.getElementById("poll-day-row");
  if (!days.length) {
    pollDraft.dayIndex = null;
    container.innerHTML = `<p class="empty-row">No itinerary days yet.</p>`;
    return;
  }
  if (pollDraft.dayIndex === null || pollDraft.dayIndex >= days.length) {
    const todayIndex = days.findIndex((d) => d.state === "today");
    pollDraft.dayIndex = todayIndex !== -1 ? todayIndex : 0;
  }
  container.innerHTML = days
    .map(
      (d, i) =>
        `<button type="button" class="chip poll-day-chip ${
          i === pollDraft.dayIndex ? "chip-organizer" : ""
        }" data-day-index="${i}">${d.weekdayShort} ${d.dateNum}</button>`
    )
    .join("");
  container.querySelectorAll(".poll-day-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      pollDraft.dayIndex = Number(chip.dataset.dayIndex);
      renderPollDayRow();
    });
  });
}

function getCreatePollActiveTab() {
  const btn = document.querySelector("#cp-tabs [data-cp-tab].active");
  return btn ? btn.dataset.cpTab : "poll";
}

function setCreatePollTab(tab) {
  document
    .getElementById("cp-poll-fields")
    .classList.toggle("hidden", tab !== "poll");
  document
    .getElementById("cp-event-fields")
    .classList.toggle("hidden", tab !== "event");
  document.getElementById("cp-form-title").textContent =
    tab === "poll" ? "New poll" : "New event";
  document.getElementById("create-poll-submit").textContent =
    tab === "poll" ? "Send poll" : "Add to itinerary";
  updateCreatePollSubmitState();
}

document.querySelectorAll("#cp-tabs [data-cp-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("#cp-tabs [data-cp-tab]")
      .forEach((b) => b.classList.toggle("active", b === btn));
    setCreatePollTab(btn.dataset.cpTab);
  });
});

function renderCreateEventParticipants() {
  const trip = state.trips.find((t) => t.id === currentTripId);
  const people = trip ? trip.people : [];
  document.getElementById("cp-event-participants").innerHTML = people
    .map(
      (p) =>
        `<button type="button" class="chip cp-event-chip chip-organizer" data-person="${p.name}">${p.name}</button>`
    )
    .join("");

  document.querySelectorAll(".cp-event-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("chip-organizer");
    });
  });
}

function updateCreatePollSubmitState() {
  if (getCreatePollActiveTab() === "event") {
    const title = document.getElementById("cp-event-title").value.trim();
    const start = document.getElementById("cp-event-start").value;
    document.getElementById("create-poll-submit").disabled = !(
      title && start
    );
    return;
  }
  const title = document.getElementById("poll-title-input").value.trim();
  const validOptions = pollDraft.options.filter((o) => o.label.trim()).length;
  const start = document.getElementById("poll-start-input").value;
  document.getElementById("create-poll-submit").disabled = !(
    title &&
    validOptions >= 2 &&
    start
  );
}

function resetCreatePollForm() {
  document.getElementById("poll-title-input").value = "";
  document.getElementById("poll-anonymous-toggle").checked = false;
  pollDraft.options = [blankPollOption(), blankPollOption(), blankPollOption()];
  pollDraft.anonymous = false;
  pollDraft.dayIndex = null;
  renderPollOptionsEditor();
  renderPollDayRow();

  document.getElementById("poll-start-input").value = "";
  document.getElementById("poll-end-input").value = "";
  document.getElementById("poll-deadline-select").value = "30";

  document.getElementById("cp-event-title").value = "";
  document.getElementById("cp-event-description").value = "";
  document.getElementById("cp-event-start").value = "";
  document.getElementById("cp-event-end").value = "";
  renderCreateEventParticipants();

  document
    .querySelectorAll("#cp-tabs [data-cp-tab]")
    .forEach((b) => b.classList.toggle("active", b.dataset.cpTab === "poll"));
  setCreatePollTab("poll");
}

document
  .getElementById("poll-title-input")
  .addEventListener("input", updateCreatePollSubmitState);

document
  .getElementById("poll-start-input")
  .addEventListener("input", updateCreatePollSubmitState);

document
  .getElementById("cp-event-title")
  .addEventListener("input", updateCreatePollSubmitState);

document
  .getElementById("cp-event-start")
  .addEventListener("input", updateCreatePollSubmitState);

document.getElementById("add-poll-option-btn").addEventListener("click", () => {
  pollDraft.options.push(blankPollOption());
  renderPollOptionsEditor();
});

document
  .getElementById("poll-anonymous-toggle")
  .addEventListener("change", (e) => {
    pollDraft.anonymous = e.target.checked;
  });

document.getElementById("create-poll-cancel").addEventListener("click", () => {
  resetCreatePollForm();
  goBack("current-trip");
});

// Re-renders whichever poll view the user currently has open, so simulated
// votes update on screen the moment they "arrive" instead of only on the
// next manual interaction.
function refreshVisiblePollViews(trip) {
  if (currentTripId !== trip.id) return;
  const activeEl = document.querySelector(".screen.active");
  const activeName = activeEl ? activeEl.dataset.screen : null;
  if (activeName === "current-trip") {
    renderPollsSummary(trip);
  } else if (activeName === "live-poll") {
    renderPollsScreen(trip.id);
  }
}

// Demo-only: stages other trip members' votes trickling in over the
// following seconds so a freshly created poll feels "live" instead of
// frozen at zero votes until someone manually interacts with it.
function simulateIncomingVotes(tripId, pollId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  const voterNames = trip.people
    .map((p) => p.name)
    .filter((name) => name !== "Ari (you)");

  voterNames.forEach((voterName, i) => {
    const delay = 1800 + i * 2200 + Math.random() * 800;
    setTimeout(() => {
      const liveTrip = state.trips.find((t) => t.id === tripId);
      if (!liveTrip) return;
      const livePoll = (liveTrip.polls || []).find((p) => p.id === pollId);
      if (!livePoll || livePoll.status === "finished") return;
      if (livePoll.options.some((o) => o.voters.includes(voterName))) return;

      const optionIndex = Math.floor(Math.random() * livePoll.options.length);
      livePoll.options[optionIndex].voters.push(voterName);

      refreshVisiblePollViews(liveTrip);
    }, delay);
  });
}

function submitCreatePoll(trip) {
  const title = document.getElementById("poll-title-input").value.trim();
  const validOptions = pollDraft.options.filter((o) => o.label.trim());
  const start = document.getElementById("poll-start-input").value;
  const end = document.getElementById("poll-end-input").value;
  const deadlineOffset = Number(
    document.getElementById("poll-deadline-select").value
  );
  if (!title || validOptions.length < 2 || !start) return;

  if (!trip.polls) trip.polls = [];

  const deadlineTime = computePollDeadlineTime(start, deadlineOffset);
  const endsAtLabel = formatTimeLabel12h(deadlineTime);

  const poll = {
    id: `poll-${Date.now()}`,
    title,
    anonymous: pollDraft.anonymous,
    status: "active",
    createdAt: Date.now(),
    endsAtLabel,
    dayIndex: pollDraft.dayIndex,
    startTime: start,
    endTime: end || undefined,
    deadlineOffset,
    options: validOptions.map((o) => ({
      label: o.label.trim(),
      description: o.description.trim(),
      image: o.image,
      keywords: [],
      voters: [],
    })),
  };
  trip.polls.push(poll);

  if (trip.itinerary && trip.itinerary[pollDraft.dayIndex]) {
    const item = {
      time: start,
      title: `${title} — poll in progress`,
      participants: trip.people.map((p) => p.name),
      participating: true,
      pending: true,
      pollId: poll.id,
    };
    if (end) item.endTime = end;
    trip.itinerary[pollDraft.dayIndex].items.push(item);
  }

  simulateIncomingVotes(trip.id, poll.id);

  resetCreatePollForm();
  logActivity("Ari (you)", trip, `Created a poll "${title}".`, {
    type: "poll",
    pollId: poll.id,
  });
  showNotification(`Poll sent to all ${trip.people.length} trip members.`, () => {
    renderPollsScreen(currentTripId);
    showScreen("live-poll");
  });
}

function submitCreateEvent(trip) {
  if (!trip.itinerary || !trip.itinerary[selectedDayIndex]) return;
  const title = document.getElementById("cp-event-title").value.trim();
  const description = document
    .getElementById("cp-event-description")
    .value.trim();
  const start = document.getElementById("cp-event-start").value;
  const end = document.getElementById("cp-event-end").value;
  if (!title || !start) return;
  const selectedPeople = Array.from(
    document.querySelectorAll(".cp-event-chip.chip-organizer")
  ).map((chip) => chip.dataset.person);

  const item = {
    title,
    description,
    time: start,
    participants: selectedPeople,
    participating: selectedPeople.includes("Ari (you)"),
  };
  if (end) item.endTime = end;

  trip.itinerary[selectedDayIndex].items.push(item);

  resetCreatePollForm();
  logActivity("Ari (you)", trip, `Added "${title}" to the itinerary.`, {
    type: "trip",
  });
  showNotification(`Added "${title}" to the itinerary.`, () => {
    renderCurrentTrip(trip.id);
    showScreen("current-trip");
  });
}

document.getElementById("create-poll-submit").addEventListener("click", () => {
  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;
  if (getCreatePollActiveTab() === "event") {
    submitCreateEvent(trip);
  } else {
    submitCreatePoll(trip);
  }
});

function pollOptionInfoCardHTML(poll, opt, index) {
  return `
    <button type="button" class="poll-option-info-card" data-poll-id="${poll.id}" data-option-index="${index}">
      <div class="poll-option-info-image" style="background:${
        opt.image || "var(--color-border)"
      }"></div>
      <p class="poll-option-info-title">${opt.label}</p>
    </button>`;
}

function pollVoteTextRowHTML(trip, poll, opt, index) {
  const youVoted = opt.voters.includes("Ari (you)");
  const pct = pollOptionPct(poll, opt);
  const hasVotes = opt.voters.length > 0;
  const votersHTML = hasVotes
    ? avatarStackHTML(
        opt.voters.map((name) => findPerson(trip, name)),
        4
      )
    : `<span class="poll-vote-placeholder"></span>`;
  return `
    <div class="poll-vote-text-row ${
      youVoted ? "you-voted" : ""
    }" role="button" tabindex="0" data-poll-id="${poll.id}" data-option-index="${index}">
      <span class="poll-vote-fill" style="width:${Math.max(pct, hasVotes ? 12 : 0)}%"></span>
      <div class="poll-vote-text-info">
        <span class="poll-vote-text-label">${opt.label}${
    youVoted ? ' <span class="voted-check">✓</span>' : ""
  }</span>
        ${
          opt.description
            ? `<span class="poll-vote-text-desc">${opt.description}</span>`
            : ""
        }
      </div>
      <span class="poll-vote-text-voters">${votersHTML}</span>
    </div>`;
}

function pollBlockHTML(trip, poll) {
  const hasAnyImage = poll.options.some((opt) => opt.image);
  const scheduleText = pollScheduleText(trip, poll);
  return `
    <div class="poll-block">
      <div class="poll-block-header">
        <div class="poll-block-heading">
          <h2 class="poll-block-title">${poll.title}</h2>
          ${
            scheduleText
              ? `<p class="poll-block-schedule">${scheduleText}</p>`
              : ""
          }
        </div>
        ${
          poll.anonymous
            ? '<span class="poll-anon-tag">Anonymous</span>'
            : ""
        }
      </div>
      ${
        hasAnyImage
          ? `<div class="poll-option-info-row">
        ${poll.options
          .map((opt, i) => pollOptionInfoCardHTML(poll, opt, i))
          .join("")}
      </div>`
          : ""
      }
      <div class="poll-vote-text-list">
        ${poll.options
          .map((opt, i) => pollVoteTextRowHTML(trip, poll, opt, i))
          .join("")}
      </div>
      <p class="poll-meta">${pollDeadlineText(poll, trip)}</p>
      <button type="button" class="btn-secondary-full" data-end-poll="${poll.id}">End poll now</button>
    </div>`;
}

function renderPollsScreen(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  currentTripId = tripId;

  const activePolls = getActivePolls(trip);
  const container = document.getElementById("polls-list");
  if (!activePolls.length) {
    container.innerHTML = `<p class="empty-row">No active polls right now.</p>`;
    return;
  }

  container.innerHTML = activePolls
    .map((poll) => pollBlockHTML(trip, poll))
    .join("");

  container.querySelectorAll(".poll-option-info-card").forEach((card) => {
    card.addEventListener("click", () => {
      const poll = activePolls.find((p) => p.id === card.dataset.pollId);
      if (!poll) return;
      const opt = poll.options[Number(card.dataset.optionIndex)];
      showOptionInfoModal(opt);
    });
  });

  container.querySelectorAll(".poll-vote-text-row").forEach((row) => {
    row.addEventListener("click", () => {
      castVote(row.dataset.pollId, Number(row.dataset.optionIndex));
      renderPollsScreen(tripId);
    });
  });

  container.querySelectorAll("[data-end-poll]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      handleEndPollClick(btn.dataset.endPoll);
    });
  });
}

function castVote(pollId, optionIndex) {
  const trip = state.trips.find((t) => t.id === currentTripId);
  const poll = trip && trip.polls.find((p) => p.id === pollId);
  if (!poll) return;
  const prevIndex = poll.options.findIndex((o) => o.voters.includes("Ari (you)"));
  if (prevIndex === optionIndex) return;
  if (prevIndex !== -1) {
    poll.options[prevIndex].voters = poll.options[prevIndex].voters.filter(
      (v) => v !== "Ari (you)"
    );
  }
  poll.options[optionIndex].voters.push("Ari (you)");
}

function renderPollFinished(poll) {
  document.getElementById("pf-title").textContent = poll.title;
  document.getElementById("pf-winner").textContent = poll.winner;

  document.getElementById("pf-options").innerHTML = poll.options
    .map((opt) => {
      const pct = pollOptionPct(poll, opt);
      const isWinner = opt.label === poll.winner;
      return `
      <div class="poll-option-vote-row read-only ${isWinner ? "winner" : ""}">
        <div class="poll-option-vote-top">
          <span class="poll-option-vote-label">${opt.label}${
        isWinner ? " 🏆" : ""
      }</span>
          <span class="poll-option-pct">${opt.voters.length} · ${pct}%</span>
        </div>
        <span class="poll-bar-track"><span class="poll-bar-fill" style="width:${pct}%"></span></span>
      </div>`;
    })
    .join("");
}

function showOptionInfoModal(opt) {
  document.getElementById("modal-option-image").style.background =
    opt.image || "var(--color-border)";
  document.getElementById("modal-option-title").textContent = opt.label;
  document.getElementById("modal-option-keywords").innerHTML = (
    opt.keywords || []
  )
    .map((k) => `<span class="keyword-chip">${k}</span>`)
    .join("");
  document.getElementById("modal-option-desc").textContent =
    opt.description || "No additional details.";
  document.getElementById("poll-option-modal").classList.remove("hidden");
}

function hideOptionInfoModal() {
  document.getElementById("poll-option-modal").classList.add("hidden");
}

document
  .getElementById("poll-option-modal-close")
  .addEventListener("click", hideOptionInfoModal);

document.getElementById("poll-option-modal").addEventListener("click", (e) => {
  if (e.target.id === "poll-option-modal") hideOptionInfoModal();
});

function pollTiedOptions(poll) {
  const maxVotes = Math.max(...poll.options.map((opt) => opt.voters.length));
  return poll.options.filter((opt) => opt.voters.length === maxVotes);
}

// manualWinnerLabel is set when the user picked a winner themselves from the
// tie-break modal — otherwise a genuine tie is broken by random pick.
function endPoll(pollId, manualWinnerLabel) {
  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;
  const poll = trip.polls.find((p) => p.id === pollId);
  if (!poll) return;

  const tiedOptions = pollTiedOptions(poll);
  const isTie = tiedOptions.length > 1;

  let winner;
  let message;
  if (manualWinnerLabel) {
    winner =
      poll.options.find((opt) => opt.label === manualWinnerLabel) ||
      tiedOptions[0];
    message = `Poll "${poll.title}" ended in a tie — you picked "${winner.label}".`;
  } else if (isTie) {
    winner = tiedOptions[Math.floor(Math.random() * tiedOptions.length)];
    message = `Poll "${poll.title}" ended in a tie — the system randomly picked "${winner.label}".`;
  } else {
    winner = tiedOptions[0];
    message = `Poll "${poll.title}" finished — ${winner.label} won.`;
  }

  poll.status = "finished";
  poll.winner = winner.label;

  if (trip.itinerary) {
    trip.itinerary.forEach((day) => {
      day.items.forEach((item) => {
        if (item.pollId === poll.id) {
          item.title = winner.label;
          item.pending = false;
          item.participating = true;
          item.resolvedByPoll = true;
        }
      });
    });
  }

  logActivity("Ari (you)", trip, message, { type: "trip" });
  renderPollFinished(poll);
  showScreen("poll-finished");
}

// Entry point for the "End poll now" button — surfaces the tie-break modal
// when there's a genuine tie instead of ending the poll immediately.
function handleEndPollClick(pollId) {
  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;
  const poll = trip.polls.find((p) => p.id === pollId);
  if (!poll) return;

  const tiedOptions = pollTiedOptions(poll);
  if (tiedOptions.length > 1) {
    openTieBreakModal(pollId, tiedOptions);
  } else {
    endPoll(pollId);
  }
}

// ---------- Tie-break modal ----------
let pendingTieBreakPollId = null;

function openTieBreakModal(pollId, tiedOptions) {
  pendingTieBreakPollId = pollId;
  document.getElementById("tie-break-options").innerHTML = tiedOptions
    .map(
      (opt) =>
        `<button type="button" class="tie-break-option-btn" data-tie-winner="${
          opt.label
        }">${opt.label}<span class="tie-break-option-votes">${
          opt.voters.length
        } vote${opt.voters.length === 1 ? "" : "s"}</span></button>`
    )
    .join("");
  document.getElementById("tie-break-modal").classList.remove("hidden");
}

function closeTieBreakModal() {
  document.getElementById("tie-break-modal").classList.add("hidden");
  pendingTieBreakPollId = null;
}

document
  .getElementById("tie-break-modal-close")
  .addEventListener("click", closeTieBreakModal);

document.getElementById("tie-break-modal").addEventListener("click", (e) => {
  if (e.target.id === "tie-break-modal") closeTieBreakModal();
});

document
  .getElementById("tie-break-options")
  .addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tie-winner]");
    if (!btn || !pendingTieBreakPollId) return;
    const pollId = pendingTieBreakPollId;
    const winnerLabel = btn.dataset.tieWinner;
    closeTieBreakModal();
    endPoll(pollId, winnerLabel);
  });

document
  .getElementById("tie-break-random-btn")
  .addEventListener("click", () => {
    if (!pendingTieBreakPollId) return;
    const pollId = pendingTieBreakPollId;
    closeTieBreakModal();
    endPoll(pollId);
  });

document.getElementById("pf-continue-btn").addEventListener("click", () => {
  renderCurrentTrip(currentTripId);
  showScreen("current-trip");
});

document.getElementById("live-poll-back").addEventListener("click", () => {
  goBack("current-trip");
});

// ---------- Expense ----------
function findPerson(trip, name) {
  return (
    trip.people.find((p) => p.name === name) || {
      name,
      initials: name.charAt(0).toUpperCase(),
      color: "#8A8F87",
    }
  );
}

// Bills split "equal" don't store explicit per-person shares (the share is
// just amount / splitAmong.length). Bills split "custom" or "percentage"
// store an explicit splitShares map. This helper reads either uniformly.
function getBillShare(bill, person) {
  if (bill.splitShares && bill.splitShares[person] !== undefined) {
    return bill.splitShares[person];
  }
  return bill.amount / bill.splitAmong.length;
}

function computeExpenseSummary(trip) {
  const bills = (trip.expenses && trip.expenses.bills) || [];
  const netByPerson = {};

  bills.forEach((bill) => {
    if (bill.paidBy === "Ari (you)") {
      bill.splitAmong.forEach((person) => {
        if (person !== "Ari (you)") {
          netByPerson[person] =
            (netByPerson[person] || 0) + getBillShare(bill, person);
        }
      });
    } else if (bill.splitAmong.includes("Ari (you)")) {
      netByPerson[bill.paidBy] =
        (netByPerson[bill.paidBy] || 0) - getBillShare(bill, "Ari (you)");
    }
  });

  const payments = (trip.expenses && trip.expenses.payments) || [];
  payments.forEach((pmt) => {
    if (pmt.from === "Ari (you)") {
      netByPerson[pmt.to] = (netByPerson[pmt.to] || 0) + pmt.amount;
    } else if (pmt.to === "Ari (you)") {
      netByPerson[pmt.from] = (netByPerson[pmt.from] || 0) - pmt.amount;
    }
  });

  const { toPay, owedToMe } = simplifyBalances(netByPerson);

  const totalSpent = bills.reduce((sum, b) => sum + b.amount, 0);
  const netBalance =
    owedToMe.reduce((sum, o) => sum + o.amount, 0) -
    toPay.reduce((sum, o) => sum + o.amount, 0);

  return { bills, toPay, owedToMe, totalSpent, netBalance };
}

// Minimal-transfer debt simplification: rather than showing every raw
// pairwise balance (which can point in both directions even when the
// overall net is one-sided), cancel the largest debt against the largest
// credit repeatedly. This guarantees the shown rows only point in one
// direction whenever that's mathematically possible, and that they always
// sum to exactly the net balance — matching how TripUp is meant to
// consolidate debts to minimize the number of payments.
function simplifyBalances(netByPerson) {
  const creditors = [];
  const debtors = [];
  Object.entries(netByPerson).forEach(([person, net]) => {
    if (net > 0.005) creditors.push({ person, amount: net });
    else if (net < -0.005) debtors.push({ person, amount: -net });
  });

  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  let ci = 0;
  let di = 0;
  while (ci < creditors.length && di < debtors.length) {
    const c = creditors[ci];
    const d = debtors[di];
    const offset = Math.min(c.amount, d.amount);
    c.amount -= offset;
    d.amount -= offset;
    if (c.amount < 0.005) ci++;
    if (d.amount < 0.005) di++;
  }

  return {
    owedToMe: creditors
      .filter((c) => c.amount > 0.005)
      .map((c) => ({ person: c.person, amount: c.amount })),
    toPay: debtors
      .filter((d) => d.amount > 0.005)
      .map((d) => ({ person: d.person, amount: d.amount })),
  };
}

function expensePersonRowHTML(trip, entry, kind) {
  const person = findPerson(trip, entry.person);
  return `
    <div class="person-row expense-person-row">
      <div class="avatar" style="background:${person.color}">${
    person.initials
  }</div>
      <div class="person-row-text">
        <p class="person-name">${person.name}</p>
      </div>
      <span class="expense-amount ${
        kind === "pay" ? "negative" : "positive"
      }">$${entry.amount.toFixed(2)}</span>
      ${
        kind === "pay"
          ? `<button type="button" class="btn-primary-sm" data-pay-person="${person.name}" data-pay-amount="${entry.amount}">Pay</button>`
          : ""
      }
    </div>`;
}

function billHistoryRowHTML(trip, bill) {
  const payer = findPerson(trip, bill.paidBy);
  const dateLabel = bill.date
    ? ` · ${new Date(`${bill.date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })}`
    : "";
  return `
    <div class="bill-history-row" role="button" tabindex="0" data-bill-id="${bill.id}">
      <div class="bill-history-text">
        <p class="bill-history-title">${bill.title}</p>
        <p class="bill-history-meta">Paid by ${payer.name} · split ${
    bill.splitAmong.length
  } ways${dateLabel}</p>
      </div>
      <span class="bill-history-amount">$${bill.amount.toFixed(2)}</span>
      <span class="chevron">›</span>
    </div>`;
}

// ---------- Add Bill ----------
const billDraft = { items: [] };

function blankBillItem() {
  const trip = state.trips.find((t) => t.id === currentTripId);
  const allNames = trip ? trip.people.map((p) => p.name) : ["Ari (you)"];
  return {
    title: "",
    amount: "",
    date: "",
    paidBy: "Ari (you)",
    splitAmong: [...allNames],
    splitMethod: "equal",
    customAmounts: {},
    customPercentages: {},
    excludeItems: [],
    description: "",
    image: null,
  };
}

function blankExcludeItem() {
  return { name: "", amount: "", excludedPeople: [] };
}

function excludeItemsTotal(item) {
  return (item.excludeItems || []).reduce(
    (sum, ex) => sum + (parseFloat(ex.amount) || 0),
    0
  );
}

// Splits `amount` so the carved-out exclude items are paid only by the
// splitAmong people NOT excluded from them, and the remainder is split
// equally across everyone in splitAmong.
function computeExcludeSplitShares(amount, splitAmong, excludeItems) {
  const shares = {};
  splitAmong.forEach((p) => (shares[p] = 0));
  const excludeTotal = (excludeItems || []).reduce(
    (sum, ex) => sum + (parseFloat(ex.amount) || 0),
    0
  );
  const baseAmount = amount - excludeTotal;
  const baseShare = splitAmong.length ? baseAmount / splitAmong.length : 0;
  splitAmong.forEach((p) => {
    shares[p] += baseShare;
  });
  (excludeItems || []).forEach((ex) => {
    const exAmount = parseFloat(ex.amount) || 0;
    const payers = splitAmong.filter((p) => !ex.excludedPeople.includes(p));
    if (!payers.length) return;
    const share = exAmount / payers.length;
    payers.forEach((p) => {
      shares[p] += share;
    });
  });
  return shares;
}

function billSplitAllocationSum(item) {
  if (item.splitMethod === "custom") {
    return item.splitAmong.reduce(
      (sum, p) => sum + (parseFloat(item.customAmounts[p]) || 0),
      0
    );
  }
  if (item.splitMethod === "percentage") {
    return item.splitAmong.reduce(
      (sum, p) => sum + (parseFloat(item.customPercentages[p]) || 0),
      0
    );
  }
  return null;
}

function isBillSplitBalanced(item) {
  if (item.splitMethod === "custom") {
    const sum = billSplitAllocationSum(item);
    return Math.abs(sum - (parseFloat(item.amount) || 0)) < 0.01;
  }
  if (item.splitMethod === "percentage") {
    const sum = billSplitAllocationSum(item);
    return Math.abs(sum - 100) < 0.1;
  }
  if (item.splitMethod === "exclude") {
    const amount = parseFloat(item.amount) || 0;
    const excludeTotal = excludeItemsTotal(item);
    const entriesValid = (item.excludeItems || []).every(
      (ex) =>
        ex.name.trim() &&
        parseFloat(ex.amount) > 0 &&
        ex.excludedPeople.length < item.splitAmong.length
    );
    return entriesValid && excludeTotal <= amount + 0.01;
  }
  return true;
}

function prefillSplitAllocation(item) {
  const amount = parseFloat(item.amount) || 0;
  const n = item.splitAmong.length || 1;
  if (item.splitMethod === "custom") {
    item.splitAmong.forEach((p) => {
      if (item.customAmounts[p] === undefined) {
        item.customAmounts[p] = (amount / n).toFixed(2);
      }
    });
  } else if (item.splitMethod === "percentage") {
    item.splitAmong.forEach((p) => {
      if (item.customPercentages[p] === undefined) {
        item.customPercentages[p] = (100 / n).toFixed(1);
      }
    });
  } else if (item.splitMethod === "exclude") {
    if (item.excludeItems.length === 0) {
      item.excludeItems.push(blankExcludeItem());
    }
  }
}

function billItemAmount(item) {
  return parseFloat(item.amount) || 0;
}

function updateBillTotal() {
  const total = billDraft.items.reduce(
    (sum, item) => sum + billItemAmount(item),
    0
  );
  document.getElementById(
    "bill-total-label"
  ).textContent = `Total: $${total.toFixed(2)} across ${
    billDraft.items.length
  } item${billDraft.items.length === 1 ? "" : "s"}`;
}

function updateExcludeTotalDisplay(billIndex) {
  const item = billDraft.items[billIndex];
  const el = document.getElementById(`bill-exclude-total-${billIndex}`);
  if (!el) return;
  const amount = parseFloat(item.amount) || 0;
  const baseAmount = amount - excludeItemsTotal(item);
  const isOver = baseAmount < -0.005;
  el.textContent = isOver
    ? "Exclusions exceed the total amount"
    : `Base amount split among everyone: $${baseAmount.toFixed(2)}`;
  el.classList.toggle("over", isOver);
}

function isBillItemValid(item) {
  if (!item.title.trim() || !item.paidBy) return false;
  return (
    parseFloat(item.amount) > 0 &&
    item.splitAmong.length > 0 &&
    isBillSplitBalanced(item)
  );
}

function updateAddBillSubmitState() {
  const valid =
    billDraft.items.length > 0 && billDraft.items.every(isBillItemValid);
  document.getElementById("add-bill-submit").disabled = !valid;
}

function updateSplitRemaining(index) {
  const item = billDraft.items[index];
  const el = document.getElementById(`split-remaining-${index}`);
  if (!el || item.splitMethod === "equal") return;
  const sum = billSplitAllocationSum(item);
  if (item.splitMethod === "custom") {
    const remaining = (parseFloat(item.amount) || 0) - sum;
    el.textContent = `Remaining: $${remaining.toFixed(2)}`;
    el.classList.toggle("over", Math.abs(remaining) > 0.01);
  } else {
    const remaining = 100 - sum;
    el.textContent = `Remaining: ${remaining.toFixed(1)}%`;
    el.classList.toggle("over", Math.abs(remaining) > 0.1);
  }
}

function splitAllocationRowsHTML(item, index) {
  if (item.splitMethod !== "custom" && item.splitMethod !== "percentage")
    return "";
  const isCustom = item.splitMethod === "custom";
  const sum = billSplitAllocationSum(item);
  const remaining = isCustom ? (parseFloat(item.amount) || 0) - sum : 100 - sum;
  const balanced = isCustom
    ? Math.abs(remaining) < 0.01
    : Math.abs(remaining) < 0.1;
  return `
    <div class="split-allocation-rows">
      ${item.splitAmong
        .map((person) => {
          const val = isCustom
            ? item.customAmounts[person] ?? ""
            : item.customPercentages[person] ?? "";
          return `
          <div class="split-allocation-row">
            <span class="split-allocation-name">${person}</span>
            <input type="number" min="0" step="${
              isCustom ? "0.01" : "0.1"
            }" class="text-input split-allocation-input" data-index="${index}" data-person="${person}" value="${val}" placeholder="${
            isCustom ? "0.00" : "0"
          }" />
            <span class="split-allocation-suffix">${
              isCustom ? "$" : "%"
            }</span>
          </div>`;
        })
        .join("")}
      <p class="split-allocation-remaining ${
        balanced ? "" : "over"
      }" id="split-remaining-${index}">${
    isCustom
      ? `Remaining: $${remaining.toFixed(2)}`
      : `Remaining: ${remaining.toFixed(1)}%`
  }</p>
    </div>`;
}

function excludeItemsHTML(item, trip, billIndex) {
  if (item.splitMethod !== "exclude") return "";
  const people = trip
    ? trip.people.filter((p) => item.splitAmong.includes(p.name))
    : [];
  const amount = parseFloat(item.amount) || 0;
  const baseAmount = amount - excludeItemsTotal(item);
  const isOver = baseAmount < -0.005;
  return `
    <div class="bill-line-items">
      ${item.excludeItems
        .map(
          (ex, exIndex) => `
        <div class="bill-line-item-card">
          <div class="bill-line-item-top">
            <input type="text" class="text-input bill-line-item-name" data-bill-index="${billIndex}" data-line-index="${exIndex}" placeholder="e.g. Wine" value="${ex.name.replace(
            /"/g,
            "&quot;"
          )}" />
            ${
              item.excludeItems.length > 1
                ? `<button type="button" class="chip-remove" data-remove-exclude-item data-bill-index="${billIndex}" data-line-index="${exIndex}" aria-label="Remove exclusion">×</button>`
                : ""
            }
          </div>
          <input type="number" min="0" step="0.01" class="text-input bill-line-item-amount" data-bill-index="${billIndex}" data-line-index="${exIndex}" placeholder="0.00" value="${
            ex.amount
          }" />
          <p class="form-label bill-line-item-shared-label">Exclude</p>
          <div class="chip-row">
            ${people
              .map(
                (p) =>
                  `<button type="button" class="chip line-item-chip ${
                    ex.excludedPeople.includes(p.name) ? "chip-organizer" : ""
                  }" data-bill-index="${billIndex}" data-line-index="${exIndex}" data-person="${
                    p.name
                  }">${p.name}</button>`
              )
              .join("")}
          </div>
        </div>`
        )
        .join("")}
      <button type="button" class="add-person-btn" data-add-exclude-item="${billIndex}">+ Add exclusion</button>
      <p class="bill-line-items-total ${
        isOver ? "over" : ""
      }" id="bill-exclude-total-${billIndex}">${
    isOver
      ? "Exclusions exceed the total amount"
      : `Base amount split among everyone: $${baseAmount.toFixed(2)}`
  }</p>
    </div>`;
}

function renderBillItemsEditor() {
  const trip = state.trips.find((t) => t.id === currentTripId);
  const people = trip ? trip.people : [];
  const container = document.getElementById("bill-items-list");

  container.innerHTML = billDraft.items
    .map(
      (item, i) => `
      <div class="bill-item-card">
        <div class="bill-item-card-top">
          <p class="bill-item-index">Item ${i + 1}</p>
          ${
            billDraft.items.length > 1
              ? `<button type="button" class="chip-remove" data-remove-item="${i}" aria-label="Remove item">×</button>`
              : ""
          }
        </div>
        <div class="form-group">
          <label class="form-label">Title</label>
          <input type="text" class="text-input bill-title-input" data-index="${i}" placeholder="e.g. Final dinner" value="${item.title.replace(
        /"/g,
        "&quot;"
      )}" />
        </div>
        <div class="form-group">
          <label class="form-label">Amount</label>
          <input type="number" min="0" step="0.01" class="text-input bill-amount-input" data-index="${i}" placeholder="0.00" value="${item.amount}" />
        </div>
        <div class="form-group">
          <label class="form-label">Date</label>
          <input type="date" class="text-input bill-date-input" data-index="${i}" value="${
        item.date || ""
      }" />
        </div>
        <div class="form-group">
          <label class="form-label">Paid by</label>
          <select class="text-input bill-paidby-select" data-index="${i}">
            ${people
              .map(
                (p) =>
                  `<option value="${p.name}" ${
                    p.name === item.paidBy ? "selected" : ""
                  }>${p.name}</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Split among</label>
          <div class="chip-row">
            ${people
              .map(
                (p) =>
                  `<button type="button" class="chip split-chip ${
                    item.splitAmong.includes(p.name) ? "chip-organizer" : ""
                  }" data-item-index="${i}" data-person="${p.name}">${
                    p.name
                  }</button>`
              )
              .join("")}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Split method</label>
          <div class="split-method-row">
            <button type="button" class="split-method-btn ${
              item.splitMethod === "equal" ? "active" : ""
            }" data-index="${i}" data-method="equal">Equal split</button>
            <button type="button" class="split-method-btn ${
              item.splitMethod === "custom" ? "active" : ""
            }" data-index="${i}" data-method="custom">Custom amount</button>
            <button type="button" class="split-method-btn ${
              item.splitMethod === "percentage" ? "active" : ""
            }" data-index="${i}" data-method="percentage">Percentage</button>
            <button type="button" class="split-method-btn ${
              item.splitMethod === "exclude" ? "active" : ""
            }" data-index="${i}" data-method="exclude">Exclude amount</button>
          </div>
          ${splitAllocationRowsHTML(item, i)}
          ${excludeItemsHTML(item, trip, i)}
        </div>
        <div class="form-group">
          <label class="form-label">Description (optional)</label>
          <div class="bill-desc-row">
            <input type="text" class="text-input bill-desc-input" data-index="${i}" placeholder="e.g. excludes wine for some" value="${item.description.replace(
        /"/g,
        "&quot;"
      )}" />
            <button type="button" class="bill-image-btn" data-index="${i}" style="${
        item.image ? `background:${item.image}` : ""
      }" aria-label="Attach image">${item.image ? "" : "+ 🖼️"}</button>
          </div>
        </div>
      </div>`
    )
    .join("");

  container.querySelectorAll(".bill-title-input").forEach((input) => {
    input.addEventListener("input", () => {
      billDraft.items[Number(input.dataset.index)].title = input.value;
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll(".bill-amount-input").forEach((input) => {
    input.addEventListener("input", () => {
      const idx = Number(input.dataset.index);
      billDraft.items[idx].amount = input.value;
      updateSplitRemaining(idx);
      updateExcludeTotalDisplay(idx);
      updateAddBillSubmitState();
      updateBillTotal();
    });
  });
  container.querySelectorAll(".bill-date-input").forEach((input) => {
    input.addEventListener("input", () => {
      billDraft.items[Number(input.dataset.index)].date = input.value;
    });
  });
  container.querySelectorAll(".bill-paidby-select").forEach((sel) => {
    sel.addEventListener("change", () => {
      billDraft.items[Number(sel.dataset.index)].paidBy = sel.value;
    });
  });
  container.querySelectorAll(".bill-desc-input").forEach((input) => {
    input.addEventListener("input", () => {
      billDraft.items[Number(input.dataset.index)].description = input.value;
    });
  });
  container.querySelectorAll(".bill-image-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = billDraft.items[Number(btn.dataset.index)];
      const currentIndex = POLL_OPTION_IMAGE_CYCLE.indexOf(item.image);
      const nextIndex = (currentIndex + 1) % POLL_OPTION_IMAGE_CYCLE.length;
      item.image = POLL_OPTION_IMAGE_CYCLE[nextIndex];
      renderBillItemsEditor();
    });
  });
  container.querySelectorAll(".split-method-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const item = billDraft.items[idx];
      item.splitMethod = btn.dataset.method;
      prefillSplitAllocation(item);
      renderBillItemsEditor();
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll(".split-allocation-input").forEach((input) => {
    input.addEventListener("input", () => {
      const idx = Number(input.dataset.index);
      const person = input.dataset.person;
      const item = billDraft.items[idx];
      if (item.splitMethod === "custom") {
        item.customAmounts[person] = input.value;
      } else if (item.splitMethod === "percentage") {
        item.customPercentages[person] = input.value;
      }
      updateSplitRemaining(idx);
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll(".split-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const idx = Number(chip.dataset.itemIndex);
      const person = chip.dataset.person;
      const item = billDraft.items[idx];
      if (item.splitAmong.includes(person)) {
        item.splitAmong = item.splitAmong.filter((p) => p !== person);
      } else {
        item.splitAmong.push(person);
      }
      prefillSplitAllocation(item);
      renderBillItemsEditor();
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll(".bill-line-item-name").forEach((input) => {
    input.addEventListener("input", () => {
      const billIndex = Number(input.dataset.billIndex);
      const lineIndex = Number(input.dataset.lineIndex);
      billDraft.items[billIndex].excludeItems[lineIndex].name = input.value;
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll(".bill-line-item-amount").forEach((input) => {
    input.addEventListener("input", () => {
      const billIndex = Number(input.dataset.billIndex);
      const lineIndex = Number(input.dataset.lineIndex);
      billDraft.items[billIndex].excludeItems[lineIndex].amount = input.value;
      updateExcludeTotalDisplay(billIndex);
      updateAddBillSubmitState();
      updateBillTotal();
    });
  });
  container.querySelectorAll(".line-item-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const billIndex = Number(chip.dataset.billIndex);
      const lineIndex = Number(chip.dataset.lineIndex);
      const person = chip.dataset.person;
      const ex = billDraft.items[billIndex].excludeItems[lineIndex];
      if (ex.excludedPeople.includes(person)) {
        ex.excludedPeople = ex.excludedPeople.filter((p) => p !== person);
      } else {
        ex.excludedPeople.push(person);
      }
      renderBillItemsEditor();
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll("[data-add-exclude-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const billIndex = Number(btn.dataset.addExcludeItem);
      billDraft.items[billIndex].excludeItems.push(blankExcludeItem());
      renderBillItemsEditor();
      updateAddBillSubmitState();
    });
  });
  container.querySelectorAll("[data-remove-exclude-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const billIndex = Number(btn.dataset.billIndex);
      const lineIndex = Number(btn.dataset.lineIndex);
      billDraft.items[billIndex].excludeItems.splice(lineIndex, 1);
      renderBillItemsEditor();
      updateAddBillSubmitState();
      updateBillTotal();
    });
  });
  container.querySelectorAll("[data-remove-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      billDraft.items.splice(Number(btn.dataset.removeItem), 1);
      renderBillItemsEditor();
      updateAddBillSubmitState();
      updateBillTotal();
    });
  });

  updateBillTotal();
}

function resetAddBillForm() {
  billDraft.items = [blankBillItem()];
  renderBillItemsEditor();
  updateAddBillSubmitState();
}

document.getElementById("add-bill-item-btn").addEventListener("click", () => {
  billDraft.items.push(blankBillItem());
  renderBillItemsEditor();
  updateAddBillSubmitState();
});

document.getElementById("add-bill-cancel").addEventListener("click", () => {
  returnToExpenseTab();
});

function formatTitleList(titles) {
  if (titles.length === 1) return `"${titles[0]}"`;
  if (titles.length === 2) return `"${titles[0]}" and "${titles[1]}"`;
  const allButLast = titles
    .slice(0, -1)
    .map((t) => `"${t}"`)
    .join(", ");
  return `${allButLast}, and "${titles[titles.length - 1]}"`;
}

function refreshVisibleExpenseViews(trip) {
  const activeEl = document.querySelector(".screen.active");
  const activeName = activeEl ? activeEl.dataset.screen : null;
  if (activeName === "home") {
    renderHome();
  } else if (activeName === "current-trip" && currentTripId === trip.id) {
    renderExpenseTab(trip);
  }
}

// Demo-only: if the new bill(s) leave Ari only owed money (owing no one
// herself), simulate everyone paying her back after a short delay — updates
// the expense view and logs a Notification Center entry on its own, without
// interrupting whatever screen the user is currently on.
function scheduleAutoSettle(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  const summary = computeExpenseSummary(trip);
  if (summary.netBalance <= 0.005) return;

  summary.owedToMe.forEach((entry, i) => {
    const delay = 7000 + i * 2200 + Math.random() * 600;
    setTimeout(() => {
      const liveTrip = state.trips.find((t) => t.id === tripId);
      if (!liveTrip) return;
      if (!liveTrip.expenses) liveTrip.expenses = { bills: [] };
      if (!liveTrip.expenses.payments) liveTrip.expenses.payments = [];

      liveTrip.expenses.payments.push({
        from: entry.person,
        to: "Ari (you)",
        amount: entry.amount,
      });

      logActivity(
        "Ari (you)",
        liveTrip,
        `${entry.person} paid you $${entry.amount.toFixed(2)}.`,
        { type: "expense" }
      );
      refreshVisibleExpenseViews(liveTrip);

      const updatedSummary = computeExpenseSummary(liveTrip);
      if (Math.abs(updatedSummary.netBalance) < 0.005) {
        logActivity(
          "Ari (you)",
          liveTrip,
          `Everyone's squared up on ${liveTrip.name}! 🎉`,
          { type: "expense" }
        );
        refreshVisibleExpenseViews(liveTrip);
      }
    }, delay);
  });
}

document.getElementById("add-bill-submit").addEventListener("click", () => {
  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;
  if (!trip.expenses) trip.expenses = { bills: [] };

  const validItems = billDraft.items.filter(isBillItemValid);
  if (!validItems.length) return;

  validItems.forEach((item, i) => {
    const amount = billItemAmount(item);
    const splitShares = {};
    let splitAmong = item.splitAmong;

    if (item.splitMethod === "custom") {
      item.splitAmong.forEach((p) => {
        splitShares[p] = parseFloat(item.customAmounts[p]) || 0;
      });
    } else if (item.splitMethod === "percentage") {
      item.splitAmong.forEach((p) => {
        const pct = parseFloat(item.customPercentages[p]) || 0;
        splitShares[p] = (amount * pct) / 100;
      });
    } else if (item.splitMethod === "exclude") {
      const shares = computeExcludeSplitShares(
        amount,
        item.splitAmong,
        item.excludeItems
      );
      item.splitAmong.forEach((p) => {
        splitShares[p] = shares[p];
      });
    } else {
      const share = amount / item.splitAmong.length;
      item.splitAmong.forEach((p) => {
        splitShares[p] = share;
      });
    }

    trip.expenses.bills.push({
      id: `bill-${Date.now()}-${i}`,
      title: item.title.trim(),
      paidBy: item.paidBy,
      amount,
      date: item.date,
      splitAmong: [...splitAmong],
      splitMethod: item.splitMethod,
      splitShares,
      excludeItems:
        item.splitMethod === "exclude"
          ? item.excludeItems.map((ex) => ({
              name: ex.name.trim(),
              amount: parseFloat(ex.amount) || 0,
              excludedPeople: [...ex.excludedPeople],
            }))
          : undefined,
      description: item.description.trim(),
      image: item.image,
    });
  });

  scheduleAutoSettle(trip.id);

  const billTitleList = formatTitleList(
    validItems.map((item) => item.title.trim())
  );
  const billLabel = `bill${validItems.length === 1 ? "" : "s"} ${billTitleList}`;

  logActivity("Ari (you)", trip, `Added ${billLabel}.`, {
    type: "expense",
  });
  showNotification(`Added ${billLabel} — balances updated for everyone.`, () => {
    returnToExpenseTab();
  });
});

// ---------- Face ID verification ----------
// Simulated — no real biometric API in a browser prototype. Mimics the
// native flow: scan, then a brief "recognized" confirmation before
// auto-continuing, with no button for the user to tap through.
function openFaceIdModal(onSuccess) {
  const modal = document.getElementById("faceid-modal");
  const icon = document.getElementById("faceid-icon");
  const face = document.getElementById("faceid-face");
  const check = document.getElementById("faceid-check");
  const status = document.getElementById("faceid-status");

  icon.classList.remove("faceid-success");
  face.classList.remove("hidden");
  check.classList.add("hidden");
  status.textContent = "Scanning Face ID…";
  modal.classList.remove("hidden");

  setTimeout(() => {
    icon.classList.add("faceid-success");
    face.classList.add("hidden");
    check.classList.remove("hidden");
    status.textContent = "Face ID Recognized";
    setTimeout(() => {
      modal.classList.add("hidden");
      onSuccess();
    }, 600);
  }, 1200);
}

// ---------- Payment ----------
let paymentTarget = null;
let selectedPaymentMethodIndex = null; // index into state.profile.paymentMethods
let addingNewPaymentMethod = false;

function openPaymentScreen(personName, amount) {
  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;
  const person = findPerson(trip, personName);
  paymentTarget = { person: personName, defaultAmount: amount };

  document.getElementById("pay-person-avatar").style.background = person.color;
  document.getElementById("pay-person-avatar").textContent = person.initials;
  document.getElementById("pay-person-name").textContent = personName;

  resetPaymentForm();
  showScreen("payment");
}

function getPaymentAmount() {
  return parseFloat(document.getElementById("pay-amount-input").value);
}

function isPaymentAmountValid() {
  const amount = getPaymentAmount();
  return Number.isFinite(amount) && amount > 0;
}

function renderPaymentMethodList() {
  const methods = state.profile.paymentMethods;
  const container = document.getElementById("payment-method-list");
  container.innerHTML = methods.length
    ? methods
        .map(
          (pm, i) => `
      <button type="button" class="payment-method-option ${
        !addingNewPaymentMethod && selectedPaymentMethodIndex === i
          ? "selected"
          : ""
      }" data-method-index="${i}">
        <span class="payment-method-row-icon">${pm.icon}</span>
        <div class="payment-method-row-text">
          <p class="payment-method-row-label">${pm.label}</p>
          <p class="payment-method-row-detail">${pm.detail}</p>
        </div>
        <span class="payment-method-check">✓</span>
      </button>`
        )
        .join("")
    : `<p class="empty-row">No saved payment methods yet.</p>`;

  container.querySelectorAll(".payment-method-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPaymentMethodIndex = Number(btn.dataset.methodIndex);
      addingNewPaymentMethod = false;
      document
        .getElementById("payment-new-method-fields")
        .classList.add("hidden");
      renderPaymentMethodList();
      updateAddMethodButtonState();
      updatePaymentSubmitState();
    });
  });
}

function updateAddMethodButtonState() {
  document
    .getElementById("payment-add-method-btn")
    .classList.toggle("selected", addingNewPaymentMethod);
}

function populateExpiryYearOptions() {
  const select = document.getElementById("pay-new-card-exp-year");
  if (select.options.length > 1) return; // already populated
  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y <= currentYear + 12; y++) {
    const opt = document.createElement("option");
    opt.value = String(y);
    opt.textContent = String(y);
    select.appendChild(opt);
  }
}

function newCardFieldValues() {
  return {
    number: document.getElementById("pay-new-card-number").value.trim(),
    name: document.getElementById("pay-new-card-name").value.trim(),
    expMonth: document.getElementById("pay-new-card-exp-month").value,
    expYear: document.getElementById("pay-new-card-exp-year").value,
    cvv: document.getElementById("pay-new-card-cvv").value.trim(),
    address: document.getElementById("pay-new-card-address").value.trim(),
  };
}

function isNewCardValid(card) {
  const digitsOnly = card.number.replace(/\s+/g, "");
  return !!(
    digitsOnly.length >= 12 &&
    /^\d+$/.test(digitsOnly) &&
    card.name &&
    card.expMonth &&
    card.expYear &&
    /^\d{3,4}$/.test(card.cvv) &&
    card.address
  );
}

function detectCardBrand(digitsOnly) {
  if (/^4/.test(digitsOnly)) return "Visa";
  if (/^5[1-5]/.test(digitsOnly)) return "Mastercard";
  if (/^3[47]/.test(digitsOnly)) return "Amex";
  if (/^6(?:011|5)/.test(digitsOnly)) return "Discover";
  return "Card";
}

function updatePaymentSubmitState() {
  let valid = isPaymentAmountValid();
  if (addingNewPaymentMethod) {
    valid = valid && isNewCardValid(newCardFieldValues());
  } else {
    valid = valid && selectedPaymentMethodIndex !== null;
  }
  document.getElementById("payment-confirm-btn").disabled = !valid;
}

function resetPaymentForm() {
  selectedPaymentMethodIndex = state.profile.paymentMethods.length ? 0 : null;
  addingNewPaymentMethod = false;
  populateExpiryYearOptions();
  if (paymentTarget) {
    document.getElementById("pay-amount-input").value =
      paymentTarget.defaultAmount.toFixed(2);
    document.getElementById(
      "pay-amount-hint"
    ).textContent = `Calculated amount: $${paymentTarget.defaultAmount.toFixed(
      2
    )} — edit if you'd like to pay a different amount.`;
  }
  document.getElementById("payment-new-method-fields").classList.add("hidden");
  document.getElementById("pay-new-card-number").value = "";
  document.getElementById("pay-new-card-name").value = "";
  document.getElementById("pay-new-card-exp-month").value = "";
  document.getElementById("pay-new-card-exp-year").value = "";
  document.getElementById("pay-new-card-cvv").value = "";
  document.getElementById("pay-new-card-address").value = "";
  renderPaymentMethodList();
  updateAddMethodButtonState();
  updatePaymentSubmitState();
}

document
  .getElementById("payment-add-method-btn")
  .addEventListener("click", () => {
    addingNewPaymentMethod = true;
    selectedPaymentMethodIndex = null;
    renderPaymentMethodList();
    updateAddMethodButtonState();
    document
      .getElementById("payment-new-method-fields")
      .classList.remove("hidden");
    updatePaymentSubmitState();
  });

document
  .getElementById("pay-amount-input")
  .addEventListener("input", updatePaymentSubmitState);

[
  "pay-new-card-number",
  "pay-new-card-name",
  "pay-new-card-exp-month",
  "pay-new-card-exp-year",
  "pay-new-card-cvv",
  "pay-new-card-address",
].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", updatePaymentSubmitState);
  el.addEventListener("change", updatePaymentSubmitState);
});

document.getElementById("payment-cancel").addEventListener("click", () => {
  returnToExpenseTab();
});

function completePayment() {
  if (!paymentTarget) return;
  if (!isPaymentAmountValid()) return;
  const amount = getPaymentAmount();
  const trip = state.trips.find((t) => t.id === currentTripId);
  if (!trip) return;
  if (!trip.expenses) trip.expenses = { bills: [] };
  if (!trip.expenses.payments) trip.expenses.payments = [];

  if (addingNewPaymentMethod) {
    const card = newCardFieldValues();
    if (!isNewCardValid(card)) return;
    const digitsOnly = card.number.replace(/\s+/g, "");
    state.profile.paymentMethods.push({
      icon: "💳",
      label: detectCardBrand(digitsOnly),
      detail: `•••• ${digitsOnly.slice(-4)}`,
    });
  }

  trip.expenses.payments.push({
    from: "Ari (you)",
    to: paymentTarget.person,
    amount,
  });

  logActivity(
    "Ari (you)",
    trip,
    `Paid ${paymentTarget.person} $${amount.toFixed(2)}. Balance updated.`,
    { type: "expense" }
  );

  const isSettled =
    Math.abs(computeExpenseSummary(trip).netBalance) < 0.005;
  let message = `You paid ${paymentTarget.person} $${amount.toFixed(
    2
  )}. Balance updated.`;
  if (isSettled) {
    message = `You paid ${paymentTarget.person} $${amount.toFixed(
      2
    )}. You're all settled up on ${trip.name}!`;
    logActivity(
      "Ari (you)",
      trip,
      `Everyone's squared up on ${trip.name}! 🎉`,
      { type: "expense" }
    );
  }
  paymentTarget = null;

  showNotification(message, () => {
    returnToExpenseTab();
  });
}

document.getElementById("payment-confirm-btn").addEventListener("click", () => {
  if (!paymentTarget) return;
  if (!isPaymentAmountValid()) return;
  if (addingNewPaymentMethod && !isNewCardValid(newCardFieldValues())) return;
  openFaceIdModal(completePayment);
});

// ---------- Create Trip ----------
const COVER_PALETTE = [
  "linear-gradient(165deg, #E59A66 0%, #C5603B 45%, #2C4254 100%)",
  "linear-gradient(165deg, #7FA0B0 0%, #3E5568 100%)",
  "linear-gradient(165deg, #6FA88A 0%, #2F5D4A 100%)",
  "linear-gradient(165deg, #B25C7A 0%, #4A3B5C 100%)",
  "linear-gradient(165deg, #C9A063 0%, #5B4632 100%)",
  "linear-gradient(165deg, #8E97D6 0%, #3A3E66 100%)",
];

const AVATAR_PALETTE = [
  "#E08D5B",
  "#4F6B52",
  "#5B7B9A",
  "#9A6F9E",
  "#C5603B",
  "#3E5568",
];

const createTripDraft = { invitees: [] };

function formatDateRange(startStr, endStr) {
  if (!startStr) return "Dates TBD";
  const opts = { month: "short", day: "numeric" };
  const start = new Date(`${startStr}T00:00:00`);
  const startLabel = start.toLocaleDateString("en-US", opts);
  if (!endStr) return startLabel;
  const end = new Date(`${endStr}T00:00:00`);
  const endLabel = end.toLocaleDateString("en-US", opts);
  return `${startLabel} – ${endLabel}`;
}

function renderInviteChips() {
  const row = document.getElementById("invite-chip-row");
  const organizerChip = `<span class="chip chip-organizer">Ari (you) · Organizer</span>`;
  const inviteeChips = createTripDraft.invitees
    .map(
      (p, i) => `
      <span class="chip">
        ${p.name}
        <button type="button" class="chip-remove" data-index="${i}" aria-label="Remove ${p.name}">×</button>
      </span>`
    )
    .join("");
  row.innerHTML = organizerChip + inviteeChips;
  row.querySelectorAll(".chip-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      createTripDraft.invitees.splice(Number(btn.dataset.index), 1);
      renderInviteChips();
    });
  });
}

function showAddPersonPanel() {
  document.getElementById("add-person-panel").classList.remove("hidden");
  document.getElementById("add-person-toggle").classList.add("hidden");
}

function hideAddPersonPanel() {
  document.getElementById("add-person-panel").classList.add("hidden");
  document.getElementById("add-person-toggle").classList.remove("hidden");
  document.getElementById("invite-name-input").value = "";
  document.getElementById("invite-contact-input").value = "";
}

function updateCreateTripSubmitState() {
  const name = document.getElementById("trip-name-input").value.trim();
  const destination = document
    .getElementById("trip-destination-input")
    .value.trim();
  document.getElementById("create-trip-submit").disabled = !(
    name && destination
  );
}

function resetCreateTripForm() {
  document.getElementById("trip-name-input").value = "";
  document.getElementById("trip-destination-input").value = "";
  document.getElementById("trip-start-input").value = "";
  document.getElementById("trip-end-input").value = "";
  document.getElementById("trip-desc-input").value = "";
  createTripDraft.invitees = [];
  renderInviteChips();
  hideAddPersonPanel();
  updateCreateTripSubmitState();
}

document
  .getElementById("trip-name-input")
  .addEventListener("input", updateCreateTripSubmitState);
document
  .getElementById("trip-destination-input")
  .addEventListener("input", updateCreateTripSubmitState);

document
  .getElementById("add-person-toggle")
  .addEventListener("click", showAddPersonPanel);
document
  .getElementById("invite-cancel-btn")
  .addEventListener("click", hideAddPersonPanel);
document.getElementById("invite-confirm-btn").addEventListener("click", () => {
  const name = document.getElementById("invite-name-input").value.trim();
  const contact = document
    .getElementById("invite-contact-input")
    .value.trim();
  if (!name || !contact) return;
  createTripDraft.invitees.push({ name, contact });
  renderInviteChips();
  hideAddPersonPanel();
});

document.getElementById("create-trip-cancel").addEventListener("click", () => {
  resetCreateTripForm();
  goBack("home");
});

document.getElementById("create-trip-submit").addEventListener("click", () => {
  const name = document.getElementById("trip-name-input").value.trim();
  const destination = document
    .getElementById("trip-destination-input")
    .value.trim();
  const start = document.getElementById("trip-start-input").value;
  const end = document.getElementById("trip-end-input").value;
  if (!name || !destination) return;

  const cover = COVER_PALETTE[state.trips.length % COVER_PALETTE.length];
  const people = [
    {
      name: "Ari (you)",
      role: "organizer",
      initials: "A",
      color: AVATAR_PALETTE[0],
      isYou: true,
    },
  ];
  createTripDraft.invitees.forEach((p, i) => {
    people.push({
      name: p.name,
      role: "participant",
      initials: p.name.trim().charAt(0).toUpperCase() || "?",
      color: AVATAR_PALETTE[(i + 1) % AVATAR_PALETTE.length],
    });
  });

  const newTrip = {
    id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
    name,
    status: "upcoming",
    location: destination,
    dateRange: formatDateRange(start, end),
    cover,
    people,
  };
  state.trips.push(newTrip);

  resetCreateTripForm();
  logActivity("Ari (you)", newTrip, "Created this trip.", { type: "trip" });
  renderHome();
  showScreen("home");
});

// ---------- Wire up static controls ----------
document.getElementById("add-trip-btn").addEventListener("click", () => {
  showScreen("create-trip");
});

document.getElementById("trip-history-back").addEventListener("click", () => {
  showScreen("home");
});

document.getElementById("stub-back-btn").addEventListener("click", () => {
  showScreen("home");
});

document.querySelectorAll(".nav-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.classList.contains("disabled")) return;
    if (tab.dataset.tab === "trips") {
      renderHome();
      showScreen("home");
    } else if (tab.dataset.tab === "notifications") {
      renderNotifications();
      showScreen("notifications");
    } else if (tab.dataset.tab === "profile") {
      renderProfile();
      showScreen("profile");
    }
  });
});

// ---------- Init ----------
renderHome();
resetCreateTripForm();
resetCreatePollForm();
resetAddBillForm();
updateUpdatesBadge();
