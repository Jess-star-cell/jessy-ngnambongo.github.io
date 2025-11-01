require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const contactRoutes = require('./routes/contact');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from project root (HTML/CSS/JS front-end)
const STATIC_DIR = path.join(__dirname, '..')
app.use(express.static(STATIC_DIR))

const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname,'messages.json');

// Ensure messages file exists
if(!fs.existsSync(DATA)) fs.writeFileSync(DATA, '[]', 'utf8');

// Routes API
app.use('/api/contact', contactRoutes);

app.get('/api/messages', (req,res)=>{
  try{
    const raw = fs.readFileSync(DATA,'utf8');
    res.setHeader('Content-Type','application/json');
    res.send(raw);
  }catch(err){
    res.status(500).send('Erreur');
  }
});

// Fallback: serve index.html for any other GET (useful for pretty URLs)
app.get('*', (req, res) => {
  const indexFile = path.join(STATIC_DIR, 'index.html');
  if (fs.existsSync(indexFile)) return res.sendFile(indexFile);
  return res.status(404).send('Not found');
});

app.listen(PORT, ()=>console.log(`Server running on http://localhost:${PORT}`));
