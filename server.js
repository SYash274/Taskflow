require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'frontend')));

app.use('/api/auth',     require('./backend/routes/auth'));
app.use('/api/projects', require('./backend/routes/projects'));
app.use('/api/tasks',    require('./backend/routes/tasks'));

app.get('/api/health', (req,res) => res.json({ ok:true }));
app.get('*', (req,res) => res.sendFile(path.join(__dirname,'frontend','index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TaskFlow running on http://localhost:${PORT}`));
