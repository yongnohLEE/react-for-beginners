import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

function Detail(props) {
  const { id } = useParams();
  console.log(id); // This will log the movie ID from the URL

  const getMovieDetails = async () => {
    const json = await (
      await fetch(`https://yts.mx/api/v2/movie_details.json?movie_id=${id}`)
    ).json();
    console.log(json); // Log the movie details
  };

  useEffect(() => {
    getMovieDetails();
  }, []);

  return <h1>Detail</h1>;
}

export default Detail;
