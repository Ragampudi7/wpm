const express = require('express');
const router = express.Router();

// Require the controller, making sure the path is correct
const ctrlMain = require('../controllers/main');

// Define the routes for each page
router.get('/', ctrlMain.home);
router.get('/report-issue', ctrlMain.reportIssue);
router.get('/view-issues', ctrlMain.viewIssues);
router.get('/login', ctrlMain.login);

module.exports = router;
