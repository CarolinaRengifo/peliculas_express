import { Router } from 'express';
const movies = [
    {
      title: "Mad Max: Fury Road",
      year: 2015,
      genre: "Action",
      starring: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"]
    },
    {
      title: "Parasite",
      year: 2019,
      genre: "Thriller",
      starring: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"]
    },
    {
      title: "Get Out",
      year: 2017,
      genre: "Horror",
      starring: ["Daniel Kaluuya", "Allison Williams", "Bradley Whitford"]
    },
    {
      title: "La La Land",
      year: 2016,
      genre: "Romance",
      starring: ["Ryan Gosling", "Emma Stone", "John Legend"]
    },
    {
      title: "Spider-Man: Into the Spider-Verse",
      year: 2018,
      genre: "Animation",
      starring: ["Shameik Moore", "Jake Johnson", "Hailee Steinfeld"]
    },
    {
      title: "1917",
      year: 2019,
      genre: "War",
      starring: ["George MacKay", "Dean-Charles Chapman", "Mark Strong"]
    },
    {
      title: "Jojo Rabbit",
      year: 2019,
      genre: "Comedy",
      starring: ["Roman Griffin Davis", "Thomasin McKenzie", "Scarlett Johansson"]
    },
    {
      title: "The Revenant",
      year: 2015,
      genre: "Adventure",
      starring: ["Leonardo DiCaprio", "Tom Hardy", "Will Poulter"]
    },
    {
      title: "Whiplash",
      year: 2014,
      genre: "Drama",
      starring: ["Miles Teller", "J.K. Simmons", "Paul Reiser"]
    },
    {
      title: "The Grand Budapest Hotel",
      year: 2014,
      genre: "Comedy",
      starring: ["Ralph Fiennes", "F. Murray Abraham", "Mathieu Amalric"]
    },
    {
      title: "Blade Runner 2049",
      year: 2017,
      genre: "Sci-Fi",
      starring: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"]
    },
    {
      title: "Moonlight",
      year: 2016,
      genre: "Drama",
      starring: ["Mahershala Ali", "Naomie Harris", "Trevante Rhodes"]
    },
    {
      title: "The Shape of Water",
      year: 2017,
      genre: "Fantasy",
      starring: ["Sally Hawkins", "Michael Shannon", "Richard Jenkins"]
    },
    {
      title: "A Star Is Born",
      year: 2018,
      genre: "Drama",
      starring: ["Bradley Cooper", "Lady Gaga", "Sam Elliott"]
    },
    {
      title: "Her",
      year: 2013,
      genre: "Romance",
      starring: ["Joaquin Phoenix", "Amy Adams", "Scarlett Johansson"]
    },
    {
      title: "Dunkirk",
      year: 2017,
      genre: "War",
      starring: ["Fionn Whitehead", "Barry Keoghan", "Mark Rylance"]
    },
    {
      title: "Joker",
      year: 2019,
      genre: "Drama",
      starring: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz"]
    },
    {
      title: "Black Panther",
      year: 2018,
      genre: "Action",
      starring: ["Chadwick Boseman", "Michael B. Jordan", "Lupita Nyong'o"]
    },
    {
      title: "The Irishman",
      year: 2019,
      genre: "Crime",
      starring: ["Robert De Niro", "Al Pacino", "Joe Pesci"]
    },
    {
      title: "Marriage Story",
      year: 2019,
      genre: "Drama",
      starring: ["Adam Driver", "Scarlett Johansson", "Laura Dern"]
    },
    {
      title: "Inception",
      year: 2010,
      genre: "Sci-Fi",
      starring: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"]
    },
    {
      title: "The Dark Knight",
      year: 2008,
      genre: "Action",
      starring: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"]
    },
    {
      title: "Pulp Fiction",
      year: 1994,
      genre: "Crime",
      starring: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"]
    },
    {
      title: "The Shawshank Redemption",
      year: 1994,
      genre: "Drama",
      starring: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"]
    },
    {
      title: "The Matrix",
      year: 1999,
      genre: "Sci-Fi",
      starring: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"]
    },
    {
      title: "Forrest Gump",
      year: 1994,
      genre: "Drama",
      starring: ["Tom Hanks", "Robin Wright", "Gary Sinise"]
    },
    {
      title: "Gladiator",
      year: 2000,
      genre: "Action",
      starring: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"]
    },
    {
      title: "Titanic",
      year: 1997,
      genre: "Romance",
      starring: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane"]
    },
    {
      title: "The Godfather",
      year: 1972,
      genre: "Crime",
      starring: ["Marlon Brando", "Al Pacino", "James Caan"]
    },
    {
      title: "The Lord of the Rings: The Fellowship of the Ring",
      year: 2001,
      genre: "Fantasy",
      starring: ["Elijah Wood", "Ian McKellen", "Orlando Bloom"]
    },
    {
      title: "Fight Club",
      year: 1999,
      genre: "Drama",
      starring: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"]
    },
    {
      title: "Avatar",
      year: 2009,
      genre: "Sci-Fi",
      starring: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"]
    },
    {
      title: "Interstellar",
      year: 2014,
      genre: "Sci-Fi",
      starring: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"]
    },
    {
      title: "Jurassic Park",
      year: 1993,
      genre: "Adventure",
      starring: ["Sam Neill", "Laura Dern", "Jeff Goldblum"]
    },
    {
      title: "The Lion King",
      year: 1994,
      genre: "Animation",
      starring: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones"]
    },
    {
      title: "Star Wars: Episode IV - A New Hope",
      year: 1977,
      genre: "Sci-Fi",
      starring: ["Mark Hamill", "Harrison Ford", "Carrie Fisher"]
    },
    {
      title: "The Silence of the Lambs",
      year: 1991,
      genre: "Thriller",
      starring: ["Jodie Foster", "Anthony Hopkins", "Lawrence A. Bonney"]
    },
    {
      title: "Saving Private Ryan",
      year: 1998,
      genre: "War",
      starring: ["Tom Hanks", "Matt Damon", "Tom Sizemore"]
    },
    {
      title: "Schindler's List",
      year: 1993,
      genre: "Drama",
      starring: ["Liam Neeson", "Ralph Fiennes", "Ben Kingsley"]
    },
    {
      title: "The Green Mile",
      year: 1999,
      genre: "Fantasy",
      starring: ["Tom Hanks", "Michael Clarke Duncan", "David Morse"]
    },
    {
      title: "Braveheart",
      year: 1995,
      genre: "Historical",
      starring: ["Mel Gibson", "Sophie Marceau", "Patrick McGoohan"]
    },
    {
      title: "The Departed",
      year: 2006,
      genre: "Crime",
      starring: ["Leonardo DiCaprio", "Matt Damon", "Jack Nicholson"]
    },
    {
      title: "Goodfellas",
      year: 1990,
      genre: "Crime",
      starring: ["Robert De Niro", "Ray Liotta", "Joe Pesci"]
    },
    {
      title: "A Beautiful Mind",
      year: 2001,
      genre: "Biography",
      starring: ["Russell Crowe", "Ed Harris", "Jennifer Connelly"]
    },
    {
      title: "The Social Network",
      year: 2010,
      genre: "Biography",
      starring: ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"]
    }
  ];

const controllermovies = {

    //obtener todas las peliculas
    ObtenerTodos: (req, res) => {
        res.status(200).json(movies);
    },  

    //obtener movies por año
    ObtenerMoviesporId: (req, res) => {
        const year = parseInt(req.params.year);
        const filteredMovies = movies.filter(movie => movie.year === year);

        if (filteredMovies.length === 0) {
            return res.status(404).json({ message: "No se encontraron películas para ese año." });
        }

        res.json(filteredMovies);
    },
    //Delete movies por Titulo
    EliminarMovies: (req, res) => {
        const title = req.params.title;
        const index = movies.findIndex(movie => movie.title === title);
        
        if (index === -1) {
            res.statusMessage = 'Pelicula no encontrada';
            return res.status(404).json({ mensaje: 'Pelicula no encontrada' });
        }
        movies.splice(index, 1);
        return res.status(200).json({ mensaje: 'Pelicula eliminada' });
    },
    //Update movies por Patch

    ModificarMovies: (req, res) => {
        const title = req.params.title;
        const {starring} = req.body;

        const movie = movies.find(movie => movie.title === title);

        if (!movie) {
            return res.status(404).json({ message: "Película no encontrada." });
        }

        if (!starring || !Array.isArray(starring)) {
            return res.status(400).json({ message: "Debes enviar un array de actores." });
        }

        movie.starring = starring;
        res.json({ message: "Elenco actualizado correctamente.", movie });
    },
    AgregarMovies: (req, res) => {
        const { title, year, genre, starring } = req.body; 

        // Validamos los datos          
        if (!title || !year || !genre || !starring) {
            res.statusMessage = 'Datos incompletos';
            return res.status(406).json({ mensaje: 'Faltan datos de la pelicula' });
        }

        const nuevapelicula = {
            title,
            year,
            genre,
            starring
        };

        movies.push(nuevapelicula);
        return res.status(201).json({ mensaje: 'Pelicula agregada', pelicula: nuevapelicula});    
    },

};

export default controllermovies;