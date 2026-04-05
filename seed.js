const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./models/Course');
const User = require('./models/User');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecoedu';

const massiveScaleCourses = [
  {
    title: "Renewable Energy Practices: Solar & Wind Integration",
    category: "Energy",
    level: "Intermediate",
    thumbnail: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    description: `
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80" alt="Solar Array" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);" />
      </div>
      <p style="font-size: 16px; line-height: 1.6;">Discover practical, real-world <b>Renewable Energy Practices</b>. This course transitions from theoretical solar and wind physics to actionable implementations for homes and entire communities.</p>
    `,
    modules: [
      {
        title: "Photovoltaic Implementation",
        content: `<h3>Scaling Solar Arrays</h3>
        <p>Photovoltaic (PV) modules combine semi-conductive materials to capture photons. The challenge lies in converting DC flow into AC power cleanly using inverters.</p>
        <img src="https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?auto=format&fit=crop&w=800" style="width: 100%; border-radius: 8px; margin: 15px 0;" />
        <p>Practical implementation requires precise alignment based on latitude. In the Northern Hemisphere, panels should face true South to maximize output across the seasons.</p>`,
        quiz: [{
          question: "In the Northern Hemisphere, which direction should solar panels face to maximize annual energy yield?",
          options: ["North", "East", "True South", "West"],
          answer: "True South"
        }]
      }
    ]
  },
  {
    title: "Waste Management Strategies: The Circular Economy",
    category: "Waste",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
    description: `
      <p style="font-size: 16px;">Break away from linear 'Take-Make-Dispose' models. This course maps out high-impact <b>Waste Management Strategies</b>, focusing heavily on upcycling and thermodynamic composting at a community scale.</p>
      <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80" style="width: 100%; border-radius: 12px; margin-top: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);" />
    `,
    modules: [
      {
        title: "Thermodynamic Composting",
        content: `<h3>Carbon vs Nitrogen Ratios</h3>
        <p>Advanced Waste Management turns biodegradable loss into high-grade agricultural soil. A thriving compost pile relies on balancing <b>Carbon (browns)</b> against <b>Nitrogen (greens)</b>.</p>
        <img src="https://images.unsplash.com/photo-1604187351574-c75ca79f5807?auto=format&fit=crop&w=800" style="width: 100%; border-radius: 8px; margin: 15px 0;" />
        <p>Strategic sorting of waste—diverting coffee grounds, vegetable scraps, and cardboard from landfills—reduces methane emissions while establishing local food security loops.</p>`,
        quiz: [{
          question: "Biodegradable organic waste rotting in landfills primarily produces which potent greenhouse gas?",
          options: ["Nitrous Oxide", "Carbon Monoxide", "Methane", "Ozone"],
          answer: "Methane"
        }]
      }
    ]
  },
  {
    title: "Biodiversity Conservation: Protecting Ecosystems",
    category: "Climate",
    level: "Beginner",
    thumbnail: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
    description: `
      <p style="font-size: 16px;">Dive into <b>Biodiversity Conservation</b> to understand how varied plant and animal species interconnect. Learn actionable steps to preserve keystone species and reverse habitat fragmentation.</p>
      <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80" style="width: 100%; border-radius: 12px; margin-top: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);" />
    `,
    modules: [
      {
        title: "Keystone Species & Habitat Corridors",
        content: `<h3>Holding the Arch Together</h3>
        <p>A keystone species functions like the literal keystone in a stone arch. If removed, the ecosystem dramatically collapses. Examples include wolves regulating deer populations or bees pollinating critical global crops.</p>
        <img src="https://images.unsplash.com/photo-1564750587285-b1a95e0bdc79?auto=format&fit=crop&w=800" style="width: 100%; border-radius: 8px; margin: 15px 0;" />
        <p>To combat habitat fragmentation (like highways splitting forests), conservationists build "Wildlife Corridors" allowing safe genetic intermingling for vulnerable populations.</p>`,
        quiz: [{
          question: "What is an architectural intervention built to combat habitat fragmentation and allow animals to cross infrastructure safely?",
          options: ["Terrarium", "Wildlife Corridors", "Concrete Aqueducts", "Fencing"],
          answer: "Wildlife Corridors"
        }]
      }
    ]
  },
  {
    title: "Climate Change Adaptation: Urban Resiliency",
    category: "Climate",
    level: "Advanced",
    thumbnail: "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=800&q=80",
    description: `
      <p style="font-size: 16px;">Addressing <b>Climate Change Adaptation</b> at scale. This course analyzes the Urban Heat Island (UHI) effect, flooding infrastructure, and civil modifications necessary for resilient societies.</p>
      <img src="https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=800&q=80" style="width: 100%; border-radius: 12px; margin-top: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);" />
    `,
    modules: [
      {
        title: "The Urban Heat Island Effect",
        content: `<h3>Cooling Brutalist Cities</h3>
        <p>Urban Heat Islands occur because concrete and asphalt absorb 95% of incoming radiant heat. In a warming world, we must actively adapt our city structures to survive heat waves.</p>
        <img src="https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800" style="width: 100%; border-radius: 8px; margin: 15px 0;" />
        <p>Adaptation strategies include expanding <b>Green Roofs</b>, painting infrastructure highly reflective colors (increasing Albedo), and implementing porous pavement to absorb flash floods.</p>`,
        quiz: [{
          question: "What specific surface property is increased when urban rooftops are painted stark white to reflect heat?",
          options: ["Thermodynamics", "Photosynthesis", "Albedo", "Permeability"],
          answer: "Albedo"
        }]
      }
    ]
  }
];

const seedCourses = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to Database. Prepping specific abstract curriculum...');

    await Course.deleteMany({});
    console.log('Cleared old courses...');

    let admin = await User.findOne({ role: 'admin' });

    const mappedCourses = massiveScaleCourses.map(c => ({
      ...c,
      createdBy: admin ? admin._id : null
    }));

    await Course.insertMany(mappedCourses);
    
    console.log('✅ HUGE SUCCESS: Seeded the 4 specific HD courses for Energy, Waste, Biodiversity, and Climate Adaptation!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedCourses();
