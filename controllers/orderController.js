const { pool, connectionString } = require('../db.js');

const { Pool } = require('pg');

const nodemailer = require('nodemailer');


exports.createOrder = async (req, res) => {
    const { user, sheets, pillowcases, duvets } = req.body;

    try {
        // Сохранение пользователя
        const userResult = await pool.query('INSERT INTO users (email, phone) VALUES (\$1, \$2) RETURNING id', [user.email, user.phone]);
        const userId = userResult.rows[0].id;

        // Сохранение простыней
        for (const sheet of sheets) {
            await pool.query('INSERT INTO sheets (user_id, type, color_id, length, width) VALUES (\$1, \$2, \$3, \$4, \$5)', [userId, sheet.type, sheet.color, sheet.length, sheet.width]);
        }

        // Сохранение наволочек
        for (const pillowcase of pillowcases) {
            await pool.query('INSERT INTO pillowcases (user_id, type, color_id, decor, decor_color_id, length, width) VALUES (\$1, \$2, \$3, \$4, \$5, \$6, \$7)', [userId, pillowcase.type, pillowcase.color, pillowcase.decor, pillowcase.decor_color_id, pillowcase.length, pillowcase.width]);
        }

        // Сохранение пододеяльников
        for (const duvet of duvets) {
            await pool.query('INSERT INTO duvets (user_id, type, color_id, length, width) VALUES (\$1, \$2, \$3, \$4, \$5)', [userId, duvet.type, duvet.color, duvet.length, duvet.width]);
        }

        // Формирование текста для email
        let orderDetails = `Ваш заказ:\n\nПростыни:\n`;
        for (const sheet of sheets) {
            const color = await pool.query('SELECT name, hex FROM colors WHERE id = \$1', [sheet.color]);
            orderDetails += `- Тип: ${sheet.type}, Цвет: ${color.rows[0].name} (Hex: ${color.rows[0].hex}), Длина: ${sheet.length}, Ширина: ${sheet.width}\n`;
        }

        orderDetails += `\nНаволочки:\n`;
        for (const pillowcase of pillowcases) {
            const color = await pool.query('SELECT name, hex FROM colors WHERE id = \$1', [pillowcase.color]);
            orderDetails += `- Тип: ${pillowcase.type}, Цвет: ${color.rows[0].name} (Hex: ${color.rows[0].hex}), Декор: ${pillowcase.decor}, Длина: ${pillowcase.length}, Ширина: ${pillowcase.width}\n`;
        }

        orderDetails += `\nПододеяльники:\n`;
        for (const duvet of duvets) {
            const color = await pool.query('SELECT name, hex FROM colors WHERE id = \$1', [duvet.color]);
            orderDetails += `- Тип: ${duvet.type}, Цвет: ${color.rows[0].name} (Hex: ${color.rows[0].hex}), Длина: ${duvet.length}, Ширина: ${duvet.width}\n`;
        }

        // Отправка email
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'egotripper609@gmail.com',
                pass: 'I5sack609' // Убедитесь, что используете безопасный способ хранения паролей
            }
        });

        const mailOptions = {
            from: 'your_email@gmail.com',
            to: user.email,
            subject: 'Ваш заказ принят',
            text: orderDetails // Текст заказа
        };

        await transporter.sendMail(mailOptions);

        // Удаление данных после отправки
        await pool.query('DELETE FROM sheets WHERE user_id = \$1', [userId]);
        await pool.query('DELETE FROM pillowcases WHERE user_id = \$1', [userId]);
        await pool.query('DELETE FROM duvets WHERE user_id = \$1', [userId]);
        await pool.query('DELETE FROM users WHERE id = \$1', [userId]);

        res.status(201).json({ message: 'Заказ успешно оформлен' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Ошибка при оформлении заказа');
    }
};
