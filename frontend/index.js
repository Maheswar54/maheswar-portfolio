const express = require('express');
const path = require('path');   
const app = express();
const PORT =  3000;
// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Set the view engine (like EJS, Pug, etc.)
app.set('view engine', 'ejs');

// Set the directory where your views (templates) are stored
app.set('views', path.join(__dirname, 'views'));
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
// Define a route for the root URL
app.get('/home', (req, res) => {
    res.render('index.ejs'); // Render the 'index' view
});
app.get('/home/about', (req, res) => {
    res.render('about.ejs'); // Render the 'about' view
});
app.get('/home/contact', (req, res) => {
    res.render('contact.ejs'); // Render the 'contact' view
});     
app.get('/home/projects', (req, res) => {
    res.render('projects.ejs'); // Render the 'projects' view
});     

app.get('/home/skills', (req, res) => {
    res.render('skills.ejs'); // Render the 'skills' view
});
app.get('/home/certifications', (req, res) => {
    res.render('certifications.ejs'); // Render the 'certifications' view
});
app.get('/home/education', (req, res) => {
    res.render('education.ejs'); // Render the 'education' view
});
app.get('/home/experience', (req, res) => {
    res.render('experience.ejs'); // Render the 'experience' view
});
app.get('/home/achievements', (req, res) => {
    res.render('achievements.ejs'); // Render the 'achievements' view
});
app.get('/home/ncc', (req, res) => {
    res.render('ncc.ejs'); // Render the 'ncc' view
});     