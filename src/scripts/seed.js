const mongoose = require('mongoose');
const User = require('../models/User');
const Task = require('../models/Task');
const logger = require('../utils/logger');

// Load environment variables
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    logger.info('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    logger.info('Cleared existing data');

    // Create users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin123',
      role: 'admin'
    });

    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'User123',
      role: 'user'
    });

    const testUser = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'Jane123',
      role: 'user'
    });

    logger.info('Created test users');

    // Create sample tasks for regular user
    const tasksForUser = [
      {
        title: 'Complete project documentation',
        description: 'Write comprehensive README and API documentation',
        status: 'in-progress',
        priority: 'high',
        userId: regularUser._id,
        tags: ['documentation', 'important']
      },
      {
        title: 'Review code changes',
        description: 'Review pull requests and provide feedback',
        status: 'pending',
        priority: 'medium',
        userId: regularUser._id,
        tags: ['code-review']
      },
      {
        title: 'Fix authentication bug',
        description: 'Debug and fix JWT token refresh issue',
        status: 'completed',
        priority: 'high',
        userId: regularUser._id,
        tags: ['bug', 'security']
      },
      {
        title: 'Update dependencies',
        description: 'Update npm packages to latest versions',
        status: 'pending',
        priority: 'low',
        userId: regularUser._id,
        tags: ['maintenance']
      },
      {
        title: 'Implement search feature',
        description: 'Add search functionality to task list',
        status: 'in-progress',
        priority: 'medium',
        userId: regularUser._id,
        tags: ['feature', 'enhancement']
      }
    ];

    // Create sample tasks for test user
    const tasksForTestUser = [
      {
        title: 'Design database schema',
        description: 'Create ERD for new features',
        status: 'pending',
        priority: 'high',
        userId: testUser._id,
        tags: ['database', 'design']
      },
      {
        title: 'Write unit tests',
        description: 'Add test coverage for authentication module',
        status: 'in-progress',
        priority: 'medium',
        userId: testUser._id,
        tags: ['testing']
      },
      {
        title: 'Deploy to staging',
        description: 'Deploy latest changes to staging environment',
        status: 'completed',
        priority: 'high',
        userId: testUser._id,
        tags: ['deployment']
      }
    ];

    // Create sample tasks for admin
    const tasksForAdmin = [
      {
        title: 'Monitor system performance',
        description: 'Check application metrics and logs',
        status: 'in-progress',
        priority: 'high',
        userId: adminUser._id,
        tags: ['monitoring', 'admin']
      },
      {
        title: 'Backup database',
        description: 'Perform weekly database backup',
        status: 'completed',
        priority: 'high',
        userId: adminUser._id,
        tags: ['backup', 'admin']
      }
    ];

    await Task.insertMany([...tasksForUser, ...tasksForTestUser, ...tasksForAdmin]);
    logger.info('Created sample tasks');

    // Print summary
    console.log('\n=================================');
    console.log('Seed Data Created Successfully!');
    console.log('=================================\n');
    
    console.log('Demo Users:');
    console.log('-------------------');
    console.log('1. Admin User');
    console.log('   Email: admin@example.com');
    console.log('   Password: Admin123');
    console.log('   Role: admin\n');
    
    console.log('2. Regular User');
    console.log('   Email: user@example.com');
    console.log('   Password: User123');
    console.log('   Role: user\n');
    
    console.log('3. Test User');
    console.log('   Email: jane@example.com');
    console.log('   Password: Jane123');
    console.log('   Role: user\n');
    
    console.log('Statistics:');
    console.log('-------------------');
    console.log(`Total Users: ${await User.countDocuments()}`);
    console.log(`Total Tasks: ${await Task.countDocuments()}`);
    console.log(`Pending Tasks: ${await Task.countDocuments({ status: 'pending' })}`);
    console.log(`In Progress: ${await Task.countDocuments({ status: 'in-progress' })}`);
    console.log(`Completed: ${await Task.countDocuments({ status: 'completed' })}`);
    console.log('\n=================================\n');

    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedData();
