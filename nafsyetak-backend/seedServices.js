// Seed Services to Database
// Run this file once to populate the database with the 4 main services

const mongoose = require('mongoose');
const Service = require('./models/Service');
require('dotenv').config();

const services = [
    {
        name: 'جلسات فردية',
        description: 'جلسات علاج نفسي فردية مع معالج متخصص لمساعدتك في التغلب على التحديات الشخصية والعاطفية. نوفر بيئة آمنة ومريحة للحديث بحرية عن مشاعرك وأفكارك.',
        category: 'individual',
        price: 500,
        duration: 60,
        isActive: true
    },
    {
        name: 'جلسات زوجية',
        description: 'علاج نفسي للأزواج لتحسين التواصل وحل النزاعات وبناء علاقة صحية ومتوازنة. نساعدكم على فهم بعضكم البعض بشكل أفضل وتطوير مهارات التواصل الفعال.',
        category: 'couples',
        price: 700,
        duration: 75,
        isActive: true
    },
    {
        name: 'جلسات عائلية',
        description: 'جلسات علاج نفسي عائلية لتحسين الديناميكية الأسرية وحل المشكلات العائلية. نعمل معاً على بناء بيئة أسرية صحية ومتوازنة.',
        category: 'family',
        price: 900,
        duration: 90,
        isActive: true
    },
    {
        name: 'باقة شهرية',
        description: 'باقة شاملة تتضمن 4 جلسات شهرية بأسعار مخفضة مع متابعة مستمرة ودعم على مدار الشهر. الحل الأمثل لمن يحتاج إلى علاج منتظم ومستمر.',
        category: 'package',
        price: 1800,
        duration: 60,
        isActive: true
    }
];

async function seedServices() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✓ Connected to MongoDB');

        // Clear existing services (optional - comment out if you want to keep existing data)
        // await Service.deleteMany({});
        // console.log('✓ Cleared existing services');

        // Check if services already exist
        const existingServices = await Service.find({});
        if (existingServices.length > 0) {
            console.log(`⚠️  Found ${existingServices.length} existing services. Skipping seed.`);
            console.log('If you want to reset, uncomment the deleteMany line in the code.');
            process.exit(0);
        }

        // Insert services
        const insertedServices = await Service.insertMany(services);
        console.log(`✓ Successfully added ${insertedServices.length} services to database!`);

        insertedServices.forEach(service => {
            console.log(`  - ${service.name} (${service.price} جنيه)`);
        });

        process.exit(0);
    } catch (error) {
        console.error('✗ Error seeding services:', error);
        process.exit(1);
    }
}

seedServices();
