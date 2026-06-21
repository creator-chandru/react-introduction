import { movies } from '../index.js';
export function Header(){
  return(
        <header>
            <nav className = "navbar">
                <img src = "OIP.webp" alt = "logo" className = "nav-logo" />
                <span>The Movie List</span>
            </nav>
        </header>
    );
}

export function Movie(props){
    return (
        <div className="movie-card">
            <div className="image">
                <img
                    src= {props.poster}
                    alt= {props.alt}
                />
            </div>

            <div className="details">
                <h2 className="title">{props.title}</h2>
                <p className="genre">{props.genre}</p>
                <p className="hero"><span>protagonist </span>: {props.hero}</p>
                <p className="plot">{props.plot}</p>
            </div>
        </div>
    );
}

export function App(){
    const SelectedMovies = movies.map((movie)=>{
        return (
            <Movie 
                key = {movie.id}
                poster = {movie.poster}
                title = {movie.title}
                genre = {movie.genre}
                hero = {movie.hero}
                plot = {movie.plot}
                alt = {movie.poster_alt}
            />
        ) 
    });
    return (
        <main>
            {SelectedMovies}
        </main>
    )
}