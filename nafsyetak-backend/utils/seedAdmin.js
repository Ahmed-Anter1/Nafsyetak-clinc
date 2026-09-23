const User = require('../models/User');
const ClinicSettings = require('../models/ClinicSettings');

/**
 * Seed initial admin account and clinic settings.
 * ADMIN_FORCE_RESET=true synchronizes the existing admin credentials once.
 */
async function seedAdmin() {
    try {
        const adminExists = await User.findOne({ role: 'admin' });
        const adminEmail = process.env.ADMIN_DEFAULT_EMAIL;
        const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD;
        const forceAdminReset = process.env.ADMIN_FORCE_RESET === 'true';

        if (!adminExists) {
            if (!adminEmail || !adminPassword) {
                console.warn('Admin seed skipped: ADMIN_DEFAULT_EMAIL and ADMIN_DEFAULT_PASSWORD are required.');
            } else {
                await User.create({
                    name: 'Admin',
                    email: adminEmail,
                    password: adminPassword,
                    role: 'admin',
                    isActive: true
                });

                console.log('Admin account created from environment variables.');
            }
        } else if (forceAdminReset) {
            if (!adminEmail || !adminPassword) {
                console.warn('Admin reset skipped: ADMIN_DEFAULT_EMAIL and ADMIN_DEFAULT_PASSWORD are required.');
            } else {
                adminExists.email = adminEmail;
                adminExists.password = adminPassword;
                adminExists.isActive = true;
                await adminExists.save();

                console.log('Admin credentials synchronized from environment variables.');
            }
        }

        await ClinicSettings.getSettings();
        console.log('Clinic settings initialized');
    } catch (error) {
        console.error('Error seeding admin:', error.message);
    }
}

module.exports = seedAdmin;