const express = require('express');
const router = express.Router();
const colorController = require('../controllers/colorController');

// Получение всех цветов
router.get('/', colorController.getColors);

// Добавление нового цвета
router.post('/', colorController.addColor);

// Редактирование цвета
router.put('/:id', colorController.updateColor);

// Удаление цвета
router.delete('/:id', colorController.deleteColor);

module.exports = router;
