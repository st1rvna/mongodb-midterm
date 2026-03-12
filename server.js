const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());


const dbURI = 'mongodb+srv://admin:midterm2026@cluster0.evvxt8d.mongodb.net/midterm?retryWrites=true&w=majority';

mongoose.connect(dbURI)
  .then(() => console.log('✅ Облачная MongoDB подключена!'))
  .catch(err => console.error('❌ Ошибка подключения:', err));

app.use('/tasks', taskRoutes);

app.listen(3000, () => {
    console.log('🚀 Сервер запущен на порту 3000');
});