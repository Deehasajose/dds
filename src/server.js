require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// serve frontend
app.use(express.static(path.join(__dirname, '..', 'public')));

// api
app.use('/api', apiRoutes);

// fallback for SPA or direct file requests
app.get('*', (req, res) => {
  // res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
  return res.status(404).json({message: "The requested endpoint could not be found!"})
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
