//load from .env
require('dotenv').config();

let express = require('express');
let path = require('path');
let indexRouter = require('../routes/index');
let workoutsRouter = require('../routes/workout');
let app = express();
let mongoose = require('mongoose');
let DB = require('./db');

//connect to MongoDB
mongoose.connect(DB.URI)
    .then(function() {
        console.log('Connected to MongoDB Atlas');
    })
    .catch(function() {
        console.log('Database connection failed. Check your connection settings.');
    });
//view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');
//read form inputs and JSON information
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/bootstrap', express.static(
    path.join(__dirname, '../node_modules/bootstrap/dist')
));
//home and workout routes
app.use('/', indexRouter);
app.use('/workouts', workoutsRouter);
module.exports = app;