const express = require('express');
//first install 'body-parser'
const bodyParser = require('body-parser');


const session = require('express-session');

const app = express();

app.use(
  session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
  })
);


app.use(bodyParser.urlencoded({extended: false}));

const adminRoutes = require('./routes/admin'); // we can omit the .js extension
const userRoutes = require('./routes/user');

app.use('/admin', adminRoutes);

app.use(userRoutes);  

app.listen(8080);
