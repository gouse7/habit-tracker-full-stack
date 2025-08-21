import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Progress = sequelize.define('Progress', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  habitId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'habits',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      notInFuture(value) {
        if (new Date(value) > new Date()) {
          throw new Error('Progress date cannot be in the future');
        }
      },
    },
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    allowNull: false,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'progress',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['habitId', 'date'],
      name: 'unique_habit_date',
    },
  ],
});

export default Progress;
