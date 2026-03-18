const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.use('/api/auth',    require('./routes/authRoutes'));
app.use('/api/users',   require('./routes/userRoutes'));
app.use('/api/groups',  require('./routes/groupRoutes'));
app.use('/api/moods',   require('./routes/moodRoutes'));
app.use('/api/suggest', require('./routes/suggestionRoutes'));

app.get('/api/health', (req, res) => {
  res.json({ message: 'VibeFinder backend is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
