require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const {
  User,
  Facility,
  Event,
  Venue,
  MenuCategory,
  MenuItem,
  Inquiry,
  Subscription,
} = require('../models');

// Seed Data
const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('🗑️  Clearing existing data...');

    // Clear existing data
    await User.deleteMany({});
    await Facility.deleteMany({});
    await Event.deleteMany({});
    await Venue.deleteMany({});
    await MenuCategory.deleteMany({});
    await MenuItem.deleteMany({});
    await Inquiry.deleteMany({});
    await Subscription.deleteMany({});

    console.log('✅ Existing data cleared');
    console.log('🌱 Seeding database...\n');

    // Create Admin User
    const admin = await User.create({
      email: 'admin@afcaleppo.com',
      password: 'Admin123!',
      firstName: 'Admin',
      lastName: 'AFC',
      role: 'admin',
    });
    console.log('✅ Admin user created');

    // Create Facilities FIRST (before creating staff)
    const padel = await Facility.create({
      type: 'padel',
      name: {
        en: 'Professional Padel Courts',
        ar: 'ملاعب بادل احترافية',
      },
      slug: 'padel-courts',
      description: {
        en: 'Two professional-grade padel courts with premium surfaces and lighting.',
        ar: 'ملعبان احترافيان للبادل مع أسطح وإضاءة متميزة.',
      },
      images: ['/images/padel-1.jpg', '/images/padel-2.jpg'],
      thumbnail: '/images/padel-1.jpg',
      capacity: 4,
      pricing: {
        type: 'hourly',
        amount: 50,
        currency: 'USD',
      },
      isActive: true,
      isFeatured: true,
    });
    console.log('✅ Padel facility created');

    const pool = await Facility.create({
      type: 'pool',
      name: {
        en: 'Olympic Swimming Pool',
        ar: 'حمام سباحة أولمبي',
      },
      slug: 'olympic-pool',
      description: {
        en: 'Olympic-size swimming pool with modern facilities.',
        ar: 'حمام سباحة بالحجم الأولمبي مع مرافق حديثة.',
      },
      images: ['/images/pool-1.jpg'],
      thumbnail: '/images/pool-1.jpg',
      capacity: 50,
      isActive: true,
    });
    console.log('✅ Pool facility created');

    // Create Staff Users (assigned to facilities)
    const padelStaff = await User.create({
      email: 'padel.staff@afcaleppo.com',
      password: 'Staff123!',
      firstName: 'Ahmad',
      lastName: 'Hassan',
      phone: '+963 11 2222222',
      role: 'staff',
      assignedFacilities: [padel._id],
    });
    console.log(`✅ Padel staff created (assigned to ${padel.name.en})`);

    const poolStaff = await User.create({
      email: 'pool.staff@afcaleppo.com',
      password: 'Staff123!',
      firstName: 'Sara',
      lastName: 'Khalil',
      phone: '+963 11 3333333',
      role: 'staff',
      assignedFacilities: [pool._id],
    });
    console.log(`✅ Pool staff created (assigned to ${pool.name.en})`);

    // Create Event
    const event = await Event.create({
      title: {
        en: 'Summer Padel Tournament',
        ar: 'بطولة البادل الصيفية',
      },
      slug: 'summer-padel-tournament',
      description: {
        en: 'Annual padel tournament for club members. Register your team now!',
        ar: 'بطولة البادل السنوية لأعضاء النادي. سجل فريقك الآن!',
      },
      image: '/images/tournament.jpg',
      category: 'tournament',
      startDate: new Date('2025-07-15T09:00:00'),
      endDate: new Date('2025-07-15T18:00:00'),
      location: {
        en: 'Padel Courts',
        ar: 'ملاعب البادل',
      },
      facility: padel._id,
      capacity: 32,
      registeredCount: 12,
      price: 20,
      status: 'upcoming',
      isFeatured: true,
      isActive: true,
    });
    console.log('✅ Event created');

    // Create Venue (Restaurant)
    const restaurant = await Venue.create({
      type: 'restaurant',
      slug: 'heritage-restaurant',
      name: {
        en: 'Heritage Restaurant',
        ar: 'مطعم التراث',
      },
      description: {
        en: 'Fine dining with authentic Syrian and international cuisine.',
        ar: 'تجربة طعام فاخرة مع مأكولات سورية وعالمية أصيلة.',
      },
      image: '/images/restaurant.jpg',
      cuisine: {
        en: 'Syrian & International',
        ar: 'سوري وعالمي',
      },
      isActive: true,
    });
    console.log('✅ Venue created');

    // Create Menu Category
    const appetizers = await MenuCategory.create({
      venue: restaurant._id,
      name: {
        en: 'Appetizers',
        ar: 'المقبلات',
      },
      description: {
        en: 'Traditional Syrian appetizers',
        ar: 'مقبلات سورية تقليدية',
      },
      order: 1,
      isActive: true,
    });
    console.log('✅ Menu category created');

    // Create Menu Items
    await MenuItem.create({
      category: appetizers._id,
      venue: restaurant._id,
      name: {
        en: 'Hummus',
        ar: 'حمص',
      },
      description: {
        en: 'Classic chickpea dip with tahini',
        ar: 'غموس الحمص الكلاسيكي مع الطحينة',
      },
      price: 8,
      currency: 'USD',
      dietaryInfo: ['vegetarian', 'vegan'],
      isAvailable: true,
      isPopular: true,
      order: 1,
    });

    await MenuItem.create({
      category: appetizers._id,
      venue: restaurant._id,
      name: {
        en: 'Fattoush Salad',
        ar: 'فتوش',
      },
      description: {
        en: 'Traditional Syrian salad with crispy pita',
        ar: 'سلطة سورية تقليدية مع خبز مقرمش',
      },
      price: 10,
      currency: 'USD',
      dietaryInfo: ['vegetarian'],
      isAvailable: true,
      order: 2,
    });
    console.log('✅ Menu items created');

    // Create Inquiry (Simple Contact Form)
    await Inquiry.create({
      name: 'Sarah Williams',
      email: 'sarah@example.com',
      phone: '+963 11 9876543',
      subject: 'Event Booking Inquiry',
      message: 'I would like to know more about booking a private event at the club.',
    });
    console.log('✅ Inquiry created');

    // Create Subscriptions (Simple Newsletter)
    await Subscription.create({
      email: 'subscriber1@example.com',
    });

    await Subscription.create({
      email: 'subscriber2@example.com',
    });
    console.log('✅ Subscriptions created');

    console.log('\n━'.repeat(50));
    console.log('✨ Database seeded successfully!');
    console.log('━'.repeat(50));
    console.log('\n📊 Summary:');
    console.log(`   Users: ${await User.countDocuments()}`);
    console.log(`   Facilities: ${await Facility.countDocuments()}`);
    console.log(`   Events: ${await Event.countDocuments()}`);
    console.log(`   Venues: ${await Venue.countDocuments()}`);
    console.log(`   Menu Categories: ${await MenuCategory.countDocuments()}`);
    console.log(`   Menu Items: ${await MenuItem.countDocuments()}`);
    console.log(`   Inquiries: ${await Inquiry.countDocuments()}`);
    console.log(`   Subscriptions: ${await Subscription.countDocuments()}`);
    console.log('\n🔑 Login Credentials:');
    console.log('━'.repeat(50));
    console.log('👑 Admin:');
    console.log('   Email: admin@afcaleppo.com');
    console.log('   Password: Admin123!');
    console.log('\n👤 Padel Staff:');
    console.log('   Email: padel.staff@afcaleppo.com');
    console.log('   Password: Staff123!');
    console.log('   Assigned to: Professional Padel Courts');
    console.log('\n👤 Pool Staff:');
    console.log('   Email: pool.staff@afcaleppo.com');
    console.log('   Password: Staff123!');
    console.log('   Assigned to: Olympic Swimming Pool');
    console.log('━'.repeat(50));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed function
seedDatabase();
