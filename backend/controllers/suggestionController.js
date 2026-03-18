const Suggestion = require('../models/suggestion');
const Group = require('../models/group');

const FALLBACK = {
  Chill: {
    summary: "Chill vibes only! Low energy, good company.",
    places: [
      { name: "Cozy Café", type: "Café", description: "Relaxed seating, soft music.", whyItFits: "Perfect for chilling.", priceRange: "$$", vibeScore: 9 },
      { name: "Riverside Park", type: "Park", description: "Quiet park by the water.", whyItFits: "Nature and minimal energy.", priceRange: "$", vibeScore: 8 },
      { name: "The Board Room", type: "Board Game Café", description: "Games, cozy chairs, comfort food.", whyItFits: "Low-key fun without loud energy.", priceRange: "$$", vibeScore: 9 }
    ]
  },
  Party: {
    summary: "Let's GOOO! Party mode activated.",
    places: [
      { name: "Neon Rooftop", type: "Bar", description: "DJ, drinks, city views.", whyItFits: "High energy party spot.", priceRange: "$$$", vibeScore: 10 },
      { name: "Club Pulse", type: "Nightclub", description: "Multi-floor club with live DJs.", whyItFits: "Built for parties.", priceRange: "$$$", vibeScore: 9 },
      { name: "Karaoke Kingdom", type: "Karaoke Bar", description: "Private rooms and cocktails.", whyItFits: "Fun and loud for a group.", priceRange: "$$", vibeScore: 8 }
    ]
  },
  Nature: {
    summary: "Fresh air and greenery incoming!",
    places: [
      { name: "Eagle Trail", type: "Hiking", description: "Scenic trail with great views.", whyItFits: "Perfect nature escape.", priceRange: "$", vibeScore: 9 },
      { name: "Botanical Garden", type: "Garden", description: "Exotic plants and photo spots.", whyItFits: "Peaceful and nature connected.", priceRange: "$", vibeScore: 8 },
      { name: "Lakeview Picnic Grounds", type: "Park", description: "Open picnic area by the lake.", whyItFits: "Relaxed outdoor hangout.", priceRange: "$", vibeScore: 8 }
    ]
  },
  Food: {
    summary: "Hungry crew! Time to eat something amazing.",
    places: [
      { name: "Street Bites Market", type: "Food Market", description: "20+ food stalls.", whyItFits: "Every food mood covered.", priceRange: "$", vibeScore: 10 },
      { name: "The Spice Route", type: "Restaurant", description: "Multi-cuisine with bold flavours.", whyItFits: "A foodie haven for everyone.", priceRange: "$$", vibeScore: 9 },
      { name: "Fusion Kitchen", type: "Restaurant", description: "Creative fusion dishes.", whyItFits: "Great for trying something new.", priceRange: "$$$", vibeScore: 8 }
    ]
  },
  Romantic: {
    summary: "Soft music, dim lights, special moments.",
    places: [
      { name: "Bella Vista", type: "Fine Dining", description: "Candlelit Italian restaurant.", whyItFits: "Sets the romantic mood perfectly.", priceRange: "$$$", vibeScore: 10 },
      { name: "Sunset Cruise", type: "Experience", description: "Boat cruise at golden hour.", whyItFits: "Nothing more romantic than sunset on water.", priceRange: "$$$", vibeScore: 10 },
      { name: "Garden Bistro", type: "Café", description: "Fairy lights and soft music.", whyItFits: "Romantic but relaxed.", priceRange: "$$", vibeScore: 9 }
    ]
  },
  Adventure: {
    summary: "Thrills and adrenaline await!",
    places: [
      { name: "AdrenaRush Park", type: "Adventure Park", description: "Zip lines and climbing.", whyItFits: "Pure adventure energy.", priceRange: "$$", vibeScore: 10 },
      { name: "Urban Escape Rooms", type: "Escape Room", description: "Immersive high-difficulty rooms.", whyItFits: "Mental challenge plus team adventure.", priceRange: "$$", vibeScore: 9 },
      { name: "Go-Kart Arena", type: "Racing", description: "Indoor track with lap timing.", whyItFits: "Fast, fun and competitive.", priceRange: "$$", vibeScore: 8 }
    ]
  }
};

// POST /api/suggest/:groupId
const getSuggestions = async (req, res) => {
  try {
    const { groupId } = req.params;

    const group = await Group.findById(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    if (!group.currentMood) {
      return res.status(400).json({ message: 'No mood votes yet!' });
    }

    const data = FALLBACK[group.currentMood];

    const suggestion = await Suggestion.create({
      group: groupId,
      mood: group.currentMood,
      places: data.places,
      aiSummary: data.summary,
    });

    res.status(200).json({ success: true, suggestion });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSuggestions };