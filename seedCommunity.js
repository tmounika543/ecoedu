const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Discussion = require('./models/Discussion');
const User = require('./models/User');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecoedu';

const generateMockDiscussions = (users) => {
  if (users.length < 2) return [];

  const communityDiscussions = [
    {
      userId: users[0]._id,
      title: "[Renewable Energy Practices] Sizing Solar Panels for my Apartment?",
      content: "I'm looking to apply the Renewable Energy Practices course! Has anyone successfully mounted a micro-inverter solar setup on a balcony? I live facing True South but I'm worried about space limitations.",
      replies: [
        {
          userId: users[1]._id,
          content: "Yes! Look into flexible crystalline panels. You can hang them with heavy-duty zip ties securely. Make sure your local HOA or management allows external mounts first!"
        }
      ]
    },
    {
      userId: users[1]._id,
      title: "[Waste Management Strategies] Neighborhood Compost Bin Pilot 🌱",
      content: "Thanks to the Waste Management course, I'm converting the empty lot behind our apartment block into a community compost zone. My current Carbon-to-Nitrogen ratio is off though. Any brown waste suggestions?",
      replies: [
        {
          userId: users[0]._id,
          content: "That's awesome! If it smells bad, you have too much Nitrogen. Try shredding standard, non-glossy cardboard boxes from your deliveries. It adds bulk Carbon very fast!"
        }
      ]
    },
    {
      userId: users[2]?._id || users[1]._id,
      title: "[Biodiversity Conservation] Local Native Seed Exchange",
      content: "In the Biodiversity Conservation module, we learned how planting native flora directly supports local keystone species, especially pollinators. Let's do a seed swap! I have excess Milkweed seeds to support Monarch butterfly corridors. Who wants some?",
      replies: [
        {
          userId: users[0]._id,
          content: "Count me in! I'll trade you for some native Wild Bergamot seeds I harvested last fall."
        }
      ]
    },
    {
      userId: users[1]._id,
      title: "[Climate Change Adaptation] Flash flooding and Rain Barrels 🌧️",
      content: "Our city has been experiencing massive flash floods (just like the Adaptation module warned). I'm thinking of building a rain barrel catchment system to ease the burden on the municipal storm drains. Which filtration screens do you recommend?",
      replies: [
        {
          userId: users[2]?._id || users[0]._id,
          content: "Definitely use a fine-mesh aluminum mosquito screen at the very top. Standing water attracts mosquitoes incredibly fast, and you don't want them laying eggs in your barrel."
        }
      ]
    }
  ];

  return communityDiscussions;
};

const seedCommunity = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to Database. Prepping specific abstract communities...');

    let users = await User.find({ role: 'user' }).limit(3);
    let admin = await User.findOne({ role: 'admin' });
    
    if (users.length < 3) {
        const mockUsers = [
            { name: "Sarah Jenkins", email: "sarah@mock.com", password: "password123", role: "user" },
            { name: "David Chen", email: "david@mock.com", password: "password123", role: "user" },
            { name: "Emma Robertson", email: "emma@mock.com", password: "password123", role: "user" }
        ];
        await User.insertMany(mockUsers);
        users = await User.find({ role: 'user' }).limit(3);
    }

    await Discussion.deleteMany({});
    console.log('Cleared old discussions...');

    const discussionsData = generateMockDiscussions(users);

    await Discussion.insertMany(discussionsData);
    
    console.log('✅ Successfully seeded Mock Community Forums matching the 4 Abstract Pillars!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding community data:', error);
    process.exit(1);
  }
};

seedCommunity();
