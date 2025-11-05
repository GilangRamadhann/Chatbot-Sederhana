const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// middleware dasar
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// routes
const chatRoutes = require('./routes/chat');
app.use('/', chatRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Chatbot running at http://localhost:${port}`);
});
