import User from './User.js';
import Habit from './Habit.js';
import Progress from './Progress.js';

// User has many Habits
User.hasMany(Habit, {
  foreignKey: 'userId',
  as: 'habits',
});

// Habit belongs to User
Habit.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// Habit has many Progress entries
Habit.hasMany(Progress, {
  foreignKey: 'habitId',
  as: 'progress',
});

// Progress belongs to Habit
Progress.belongsTo(Habit, {
  foreignKey: 'habitId',
  as: 'habit',
});

// User has many Progress through Habits
User.hasMany(Progress, {
  through: Habit,
  foreignKey: 'userId',
  as: 'habitProgress',
});

const models = {
  User,
  Habit,
  Progress,
};

export default models;
