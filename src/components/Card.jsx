import "./movies.css"

const Card = ({ movies }) => {
  const { name, id, rating,img_url, description, Genre } = movies;
   const classRating = rating >= 8.5 ? "super_hit" : "average";



  const ratingClass = rating >= 8.5 ? "super_border" : "average_border";
  
  return (
    <li>
      <img src={img_url} alt="images" />
      <h4>{name}</h4>
      <h5 className={classRating}>{rating} </h5>
      <p>{description}</p>
      <p>{Genre} </p>
      <button className={` button ${ratingClass}`}> Watch </button>
    </li>
  );
};

export default Card;
