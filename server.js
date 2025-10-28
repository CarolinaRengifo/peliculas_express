// Importamos el módulo express
import express from 'express';
import movieroutes from './rutas/movierutes.js';
import controllermovies from './controller/controllermovies.js';
//////////////////////////////////////------/////////////////////////////
// Creamos una instancia de la aplicación
const app = express();

// Definimos el puerto de escucha
const port = 8080;


//////////////////////////////////////------/////////////////////////////
//middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/api/movies', movieroutes);
//////////////////////////////////////------/////////////////////////////
// Iniciamos el servidor
app.listen(port, () => {
    console.log(`El servidor está activo en el puerto: ${port}`);
});
