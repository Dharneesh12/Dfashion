const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Creating admin user...');
  
  try {
    const hashedPassword = await bcrypt.hash('Dharn@123', 12);
    
    const admin = await prisma.user.upsert({
      where: { email: 'dharneeshthangavel1@gmail.com' },
      update: {},
      create: {
        name: 'DÉVO Admin',
        email: 'dharneeshthangavel1@gmail.com',
        password: hashedPassword,
        role: 'ADMIN',
      },
    });
    
    console.log('✅ Admin user created/updated:', admin.email);
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
