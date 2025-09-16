const express = require('express');
const bodyParser = require('body-parser');
const colorRoutes = require('./routes/colorRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public')); // Для статических файлов, если HTML в папке public

// Маршруты
app.use('/api/colors', colorRoutes);
app.use('/api/orders', orderRoutes);

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});
