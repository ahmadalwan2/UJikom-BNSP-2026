const { User } = require('./src/models');

async function updateCredentials() {
  try {
    // Update Admin
    await User.update(
      { email: 'admin@gmail.com', password: 'admin', name: 'Admin Lumira' },
      { where: { role: 'admin' } }
    );
    console.log('✅ Admin credentials updated successfully');

    // Update User
    await User.update(
      { email: 'user@gmail.com', password: 'user', name: 'User Lumira' },
      { where: { role: 'user' } }
    );
    console.log('✅ User credentials updated successfully');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating credentials:', error);
    process.exit(1);
  }
}

updateCredentials();
