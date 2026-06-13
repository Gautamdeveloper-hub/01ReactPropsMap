import MovieCard from  "../api/MovieCard.json"
import Card from "./Card.jsx";
import "./movies.css"
const Movies = () => {
  return (
    <>
      <ul className="grid grid-three--cols">
        {MovieCard.map((data) => {
          return <Card key={data.id} movies={data} />;
        })}
      </ul>
    </>
  );
}

export default Movies
