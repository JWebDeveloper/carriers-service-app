// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const bodyParser = require('body-parser');

// const app = express();
// const port = 3000;

// app.use(cors());
// app.use(bodyParser.json());

// mongoose.connect('mongodb://127.0.0.1:27017/carrier-services', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('MongoDB connected'))
// .catch(err => console.error(err));

// const userSchema = new mongoose.Schema({ name: String, email: String });
// const User = mongoose.model('User', userSchema);

// app.get('/users', async (req, res) => {
//   const users = await User.find();
//   res.json(users);
// });

// app.post('/users', async (req, res) => {
//   const newUser = new User(req.body);
//   await newUser.save();
//   res.json(newUser);
// });

// app.listen(port, () => console.log(`Server running at http://localhost:${port}`));

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./utils/db');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
const carrierRoutes = require('./routes/carrier.routes');
app.use('/carriers', carrierRoutes);

// Start server
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
