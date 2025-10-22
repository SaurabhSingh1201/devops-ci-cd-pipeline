const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => res.send('🚀 DevOps CI/CD Demo running successfully!'));
app.get('/healthz', (req, res) => res.status(200).send('ok'));
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
