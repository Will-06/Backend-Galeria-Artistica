const User = require('./models/User');

const createAdmin = async () => {
  try {
    const email = 'Wilberhernan06@gmail.com';  // tu email
    const password = 'Wh3218766506';            // tu contraseña
    const role = 'admin';

    const userId = await User.create(email, password, role);
    console.log(`✅ Admin creado con id ${userId}`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();
