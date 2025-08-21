'use strict';

import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    // Create test users
    const users = await queryInterface.bulkInsert('users', [
      {
        id: uuidv4(),
        username: 'testuser1',
        email: 'test1@example.com',
        password: await bcrypt.hash('password123', 10),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        username: 'testuser2',
        email: 'test2@example.com',
        password: await bcrypt.hash('password123', 10),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], { returning: true });

    // Get the user IDs
    const [user1, user2] = await queryInterface.sequelize.query(
      'SELECT id FROM users ORDER BY username',
      { type: Sequelize.QueryTypes.SELECT }
    );

    // Create test habits
    const habits = await queryInterface.bulkInsert('habits', [
      {
        id: uuidv4(),
        name: 'Morning Run',
        description: 'Run for at least 30 minutes every morning',
        userId: user1.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Read a Book',
        description: 'Read at least 10 pages every day',
        userId: user1.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Meditation',
        description: 'Meditate for 15 minutes daily',
        userId: user2.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], { returning: true });

    // Get the habit IDs
    const habitIds = await queryInterface.sequelize.query(
      'SELECT id FROM habits',
      { type: Sequelize.QueryTypes.SELECT }
    );

    // Create test progress entries
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const progressData = [];
    
    // Create progress for each habit for the last 7 days
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      habitIds.forEach(habit => {
        progressData.push({
          id: uuidv4(),
          habitId: habit.id,
          date: date.toISOString().split('T')[0], // Format as YYYY-MM-DD
          completed: Math.random() > 0.3, // 70% chance of being completed
          notes: Math.random() > 0.7 ? 'Completed with good progress' : null,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      });
    }

    await queryInterface.bulkInsert('progress', progressData);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('progress', null, {});
    await queryInterface.bulkDelete('habits', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};
