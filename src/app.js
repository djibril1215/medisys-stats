const express = require('express');
const cors = require('cors');
require('dotenv').config();
const statsRoutes = require('./routes/statsRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'MediSys Stats Service is running' });
});

app.use('/api/stats', statsRoutes);

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Stats service running on port ${PORT}`);
});
