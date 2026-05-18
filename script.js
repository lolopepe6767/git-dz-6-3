seriesAndFilms = [
  {
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    rating: 9.5,
    seasons: 5,
    duration: 47,
    finished: true,
    actors: ["Bryan Cranston", "Aaron Paul"],
    country: "USA"
  },
  {
    title: "Game of Thrones",
    year: 2011,
    genre: "Fantasy",
    rating: 9.2,
    seasons: 8,
    duration: 57,
    finished: false,
    actors: ["Emilia Clarke", "Kit Harington"],
    country: "UK"
  },
  {
    title: "Stranger Things",
    year: 2016,
    genre: "Sci-Fi",
    rating: 8.7,
    seasons: 5,
    duration: 51,
    finished: true,
    actors: ["Millie Bobby Brown", "Winona Ryder"],
    country: "USA"
  },
  {
    title: "Chernobyl",
    year: 2019,
    genre: "Drama",
    rating: 9.4,
    seasons: 1,
    duration: 60,
    finished: false,
    actors: ["Jared Harris", "Stellan Skarsgård"],
    country: "USA"
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    seasons: null,
    duration: 152,
    finished: true,
    actors: ["Christian Bale", "Heath Ledger"],
    country: "USA"
  },
  {
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 8.8,
    seasons: null,
    duration: 148,
    finished: false,
    actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
    country: "USA"
  },
  {
    title: "Sherlock",
    year: 2010,
    genre: "Mystery",
    rating: 9.1,
    seasons: 4,
    duration: 90,
    finished: true,
    actors: ["Benedict Cumberbatch", "Martin Freeman"],
    country: "UK"
  },
  {
    title: "The Boys",
    year: 2019,
    genre: "Action",
    rating: 8.7,
    seasons: 5,
    duration: 60,
    finished: true,
    actors: ["Karl Urban", "Jack Quaid"],
    country: "USA"
  },
  {
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.6,
    seasons: null,
    duration: 169,
    finished: true,
    actors: ["Matthew McConaughey", "Anne Hathaway"],
    country: "USA"
  },
  {
    title: "Peaky Blinders",
    year: 2013,
    genre: "Crime",
    rating: 8.8,
    seasons: 6,
    duration: 60,
    finished: false,
    actors: ["Cillian Murphy", "Paul Anderson"],
    country: "UK"
  }
]

seriesAndFilms.forEach(film => console.log(`${film?.title} — рейтинг: ${film?.rating}`));

const formattedFilm = seriesAndFilms.map(film => `${film?.title} (${film?.year}) - ${film?.seasons ?? 0} сезонов`);
console.log(formattedFilm);

const unfinishedFilms = seriesAndFilms.filter(film => !film?.finished);
console.log(unfinishedFilms);

const seasonFive = seriesAndFilms.find(film => (film?.seasons ?? 0) > 5);
console.log(seasonFive);

const ratingOverNine = seriesAndFilms.some(film => film?.rating > 9);
console.log(ratingOverNine);

const allFilms = seriesAndFilms.every(film => film?.year > 2000);
console.log(allFilms);

const totalRating = seriesAndFilms.reduce((acc, current) => acc + current.rating, 0);
const arithmeticMean = totalRating / seriesAndFilms.length;
console.log(arithmeticMean);

const ratingScore = seriesAndFilms.toSorted((a, b) => b.rating - a.rating);
console.log(ratingScore);





