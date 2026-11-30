// load from .env
require('dotenv').config();

let express = require('express');
let path = require('path');
let indexRouter = require('../routes/index');
let workoutsRouter = require('../routes/workout');
let app = express();
let mongoose = require('mongoose');
let DB = require('./db');

//imports - Authentication
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const flash = require('connect-flash');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
let userModel = require('../models/users');
let User = userModel.User;

//check user settings - Authentication
let requiredSettings = [
    'MONGODB_URI',
    'SESSION_SECRET',
    'GOOGLE_CLIENT_ID',
    'GOOGLE_CLIENT_SECRET',
    'GITHUB_CLIENT_ID',
    'GITHUB_CLIENT_SECRET'
];
let missingSettings = requiredSettings.filter((name) => !process.env[name]?.trim());
if(missingSettings.length > 0)
{
    throw new Error('Missing environment variables: ' + missingSettings.join(', '));
}
let appUrl = new URL(process.env.APP_URL || process.env.RENDER_EXTERNAL_URL ||
    'http://localhost:' + (process.env.PORT || 3001));
let production = process.env.NODE_ENV === 'production';
if(production)
{
    if(appUrl.protocol !== 'https:')
    {
        throw new Error('APP_URL must use HTTPS in production.');
    }
    app.set('trust proxy', 1);
}

//connect to MongoDB
let database = mongoose.connect(DB.URI).then(async () => {
    await User.init();
    return mongoose.connection.getClient();
});

let sessionStore = MongoStore.create({ clientPromise: database });
app.databaseReady = sessionStore.collectionP;

//engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

//Bootstrap
app.use(express.static(path.join(__dirname, '../public')));
app.use('/bootstrap', express.static(
    path.join(__dirname, '../node_modules/bootstrap/dist')
));

//sessions and messages - Authentication
app.use(session({
    secret: process.env.SESSION_SECRET,
    saveUninitialized: false,
    resave: false,
    store: sessionStore,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: production
    }
}));
app.use(flash());
passport.serializeUser((user, done) => {
    done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
    try {
        let user = await User.findById(id);
        done(null, user || false);
    }
    catch(err)
    {
        done(err);
    }
});

//sees if user has an account or create their account on first sign on - Authentication
async function signInUser(provider, profile, done)
{
    try {
        if(!profile.id)
        {
            return done(null, false);
        }
        let displayName = (profile.displayName || '').trim() ||
            (profile.username || '').trim() || 'Workout Tracker User';
        let user = await User.findOneAndUpdate(
            { provider: provider, providerId: String(profile.id) },
            { $setOnInsert: { displayName: displayName } },
            { upsert: true, returnDocument: 'after', runValidators: true }
        );
        done(null, user);
    }
    catch(err)
    {
        done(err);
    }
}

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: new URL('/auth/google/callback', appUrl).href,
    state: true
}, (accessToken, refreshToken, profile, done) => {
    signInUser('google', profile, done);
}));

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: new URL('/auth/github/callback', appUrl).href,
    state: true
}, (accessToken, refreshToken, profile, done) => {
    signInUser('github', profile, done);
}));
app.use(passport.initialize());
app.use(passport.session());
app.use((req,res,next) => {
    res.locals.displayName = req.user ? req.user.displayName : '';
    next();
});

//home and workout routes
app.use('/', indexRouter);
app.use('/workouts', workoutsRouter);
module.exports = app;