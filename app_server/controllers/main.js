// Controller for the home page
const home = (req, res) => {
    res.render('home', { title: 'Airport Maintenance' });
};

// Controller for the report issue page
const reportIssue = (req, res) => {
    res.render('report-issue', { title: 'Report an Issue' });
};

// Controller for the view issues page
const viewIssues = (req, res) => {
    res.render('view-issues', { title: 'Current Issues' });
};

// Controller for the login page
const login = (req, res) => {
    res.render('login', { title: 'Staff Login' });
};

// Export the functions so the routes can use them
module.exports = {
    home,
    reportIssue,
    viewIssues,
    login
};
