let express = require('express');
let router = express.Router();
/*Get home page*/
router.get('/', function(req, res) {
    res.render('index', {
        title: 'Workout Tracker'
    });
});

module.exports = router;