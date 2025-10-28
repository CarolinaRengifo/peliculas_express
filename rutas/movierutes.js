import { Router } from 'express';
import  controllermovies from '../controller/controllermovies.js';

const movieroutes = Router();

movieroutes.get('/', controllermovies.ObtenerTodos);

movieroutes.get('/:year', controllermovies.ObtenerMoviesporId);

movieroutes.delete('/:title', controllermovies.EliminarMovies);

movieroutes.patch('/:title', controllermovies.ModificarMovies);

movieroutes.post('/', controllermovies.AgregarMovies);

export default movieroutes;