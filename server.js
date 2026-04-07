const express = require('express');
const fs = require('fs');
const multer = require('multer'); // The tool for picking files
const path = require('path');
const app = express();

// --- 1. SET UP WHERE IMAGES GO ---
const storage = multer.diskStorage({
    destination: './uploads/', // Save to the folder we made in Step 2
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Rename file to avoid duplicates
    }
});
const upload = multer({ storage: storage });

// --- 2. BASIC SETTINGS ---
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); 
app.use('/uploads', express.static('uploads')); // Tell the website it's okay to show files from 'uploads'

// Function to read your JSON data
const getData = () => JSON.parse(fs.readFileSync('data.json'));

// --- 3. THE PAGES ---
app.get('/', (req, res) => {
    const data = getData();
    res.render('index', { company: data.company, team: data.team });
});

app.get('/admin', (req, res) => {
    res.render('admin');
});

// --- 4. THE "SAVE" ACTION ---
// 'imageFile' must match the name in your HTML form
app.post('/add-member', upload.single('imageFile'), (req, res) => {
    const data = getData();
    
    const newMember = {
        id: Date.now(),
        name: req.body.name,
        role: req.body.role,
        bio: req.body.bio,
        // If you picked a file, use its path. Otherwise, use a placeholder.
        image: req.file ? `/uploads/${req.file.filename}` : 'https://via.placeholder.com/150'
    };

    data.team.push(newMember);
    fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
    res.redirect('/'); // Go to the home page after saving
});

app.listen(3000, () => console.log('✅ System Ready! Go to http://localhost:3000/admin'));