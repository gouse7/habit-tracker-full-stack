# Install dependencies
npm install

# Create the database
npx sequelize-cli db:create

# Run migrations
npx sequelize-cli db:migrate

# Seed the database with test data
npx sequelize-cli db:seed:all

# Start the development server
npm run dev