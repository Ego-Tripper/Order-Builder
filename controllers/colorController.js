const { pool, connectionString } = require('../db.js');

const { Pool } = require('pg');






// Получение всех цветов
exports.getColors = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM colors');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ошибка при получении цветов');
    }
};

// Добавление нового цвета
exports.addColor = async (req, res) => {
    const { name, hex } = req.body;
    try {
        const result = await pool.query('INSERT INTO colors (name, hex) VALUES (\$1, \$2) RETURNING *', [name, hex]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ошибка при добавлении цвета');
    }
};

// Редактирование цвета
exports.updateColor = async (req, res) => {
    const { id } = req.params;
    const { name, hex } = req.body;
    try {
        const result = await pool.query('UPDATE colors SET name = \$1, hex = \$2 WHERE id = \$3 RETURNING *', [name, hex, id]);
        if (result.rows.length === 0) {
            return res.status(404).send('Цвет не найден');
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).send('Ошибка при обновлении цвета');
    }
};

// Удаление цвета
exports.deleteColor = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM colors WHERE id = \$1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).send('Цвет не найден');
        }
        res.json({ message: 'Цвет успешно удален' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ошибка при удалении цвета');
    }
};
