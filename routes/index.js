let express = require('express');
let router = express.Router();
/*Authentication*/
const passport = require('passport');
/*Get home page*/
router.get('/', function(req, res) {
    res.render('index', {
        title: 'Workout Tracker'
    });
});

/*login page*/
router.get('/login',(req,res,next) => {
    if(!req.user)
    {
        res.render('Authentication/login',{
            title: 'Login',
            message: req.flash('loginMessage')
        });
    }
    else
    {
        return res.redirect('/workouts');
    }
});

/*register page*/
router.get('/register',(req,res,next) => {
    if(!req.user)
    {
        res.render('Authentication/register',{
            title: 'Register',
            message: req.flash('loginMessage')
        });
    }
    else
    {
        return res.redirect('/workouts');
    }
});

router.get('/auth/google', passport.authenticate('google', {
    scope: ['profile']
}));
router.get('/auth/google/callback', passport.authenticate('google', {
    failureRedirect: '/login',
    failureFlash: {
        type: 'loginMessage',
        message: 'Google signin was cancelled and is not completed'
    }
}), (req,res) => {
    res.redirect('/workouts');
});

router.get('/auth/github', passport.authenticate('github'));
router.get('/auth/github/callback', passport.authenticate('github', {
    failureRedirect: '/login',
    failureFlash: {
        type: 'loginMessage',
        message: 'GitHub signin was cancelled and is not completed.'
    }
}), (req,res) => {
    res.redirect('/workouts');
});

/*Logout*/
router.post('/logout',(req,res,next) => {
    req.logout((err) => {
        if(err)
        {
            return next(err);
        }
        res.redirect('/');
    });
});
module.exports = router;