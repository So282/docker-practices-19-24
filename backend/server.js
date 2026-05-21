const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const SERVER_ID = process.env.SERVER_ID || 'backend-1';

// Простой эндпоинт для проверки балансировки
app.get('/', (req, res) => {
  res.json({ 
    server: SERVER_ID, 
    timestamp: new Date().toISOString(),
    status: 'ok'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', server: SERVER_ID });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server ${SERVER_ID} running on port ${PORT}`);
});
