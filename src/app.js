const express = require('express');
require('dotenv').config();
const statsRoutes = require('./routes/statsRoutes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'MediSys Stats Service is running' });
});

app.use('/api/stats', statsRoutes);

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Stats service running on port ${PORT}`);
});
