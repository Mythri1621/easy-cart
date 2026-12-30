
var express = require('express');
var router = express.Router();

/* Welcome page */
router.get('/', function(req, res, next) {
    res.render('index', {
        title: 'Online Shopping Cart'
    });
});

/* Location page */
router.get('/location', function(req, res, next) {
    res.render('index', {
        title: 'Location info'
    });
});

/* Review page */
router.get('/location/review', function(req, res, next) {
    res.render('index', {
        title: 'Review'
    });
});

/* About page */
router.get('/about', function(req, res, next) {
    res.render('index', {
        title: 'About'
    });
});

module.exports = router;
