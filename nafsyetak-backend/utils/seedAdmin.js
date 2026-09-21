const User = require('../models/User');
const ClinicSettings = require('../models/ClinicSettings');

/**
 * Seed initial admin account and clinic settings
 */
async function seedAdmin() {
    try {
        // Check if admin exists
        const adminExists = await User.findOne({ role: 'admin' });

        if (!adminExists) {
            const adminEmail = process.env.ADMIN_DEFAULT_EMAIL || 'admin@nafsyetak.com';
            const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'Admin123!';

            await User.create({
                name: 'Admin',
                email: adminEmail,
                password: adminPassword,
                role: 'admin',
                isActive: true
            });

            console.log('✅ Admin account created');
            console.log(`   Email: ${adminEmail}`);
            console.log(`   Password: ${adminPassword}`);
            console.log('   ⚠️  IMPORTANT: Please change the admin password immediately!');
        }

        // Initialize clinic settings
        await ClinicSettings.getSettings();
        console.log('✅ Clinic settings initialized');

    } catch (error) {
        console.error('❌ Error seeding admin:', error.message);
    }
}

module.exports = seedAdmin;
