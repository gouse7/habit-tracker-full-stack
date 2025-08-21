'use strict';

/** @type {import('sequelize-cli').Migration} */
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('progress', {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
    },
    habitId: {
      type: Sequelize.UUID,
      allowNull: false,
      references: {
        model: 'habits',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    date: {
      type: Sequelize.DATEONLY,
      allowNull: false,
    },
    completed: {
      type: Sequelize.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    notes: {
      type: Sequelize.TEXT,
      allowNull: true,
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  });

  // Add indexes
  await queryInterface.addIndex('progress', ['habitId']);
  await queryInterface.addIndex('progress', ['date']);

  // Add unique constraint for habitId and date
  await queryInterface.addConstraint('progress', {
    fields: ['habitId', 'date'],
    type: 'unique',
    name: 'unique_habit_date'
  });
}
export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('progress');
}
