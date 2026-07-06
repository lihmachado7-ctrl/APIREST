const mongoose = require('mongoose');

//const DB = 'mongodb//formacion:yw5F4vzoStuAyuVH@cluster0.d9iurel.mongodb.net/datosempleado?retryWrites=true&w=majority&appName=Cluster0';
const DB = 'mongodb://formacion:yw5F4vzoStuAyuVH@ac-l2ci6oh-shard-00-00.d9iurel.mongodb.net:27017,ac-l2ci6oh-shard-00-01.d9iurel.mongodb.net:27017,ac-l2ci6oh-shard-00-02.d9iurel.mongodb.net:27017/datosempleado?ssl=true&replicaSet=atlas-pjgh8y-shard-0&authSource=admin&appName=Cluster0';

mongoose.connect(DB)
  .then(() => console.log('Base de datos conectada'))
  .catch(err => console.error('Error al conectar:', err));

module.exports = mongoose;