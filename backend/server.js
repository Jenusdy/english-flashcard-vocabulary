const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const vocabRoutes = require('./routes/vocabRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// REST API endpoint registration
app.use('/api', vocabRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server!' });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
