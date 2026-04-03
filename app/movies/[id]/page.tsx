
"use client";
import { MovieDetailInterface } from "@/components/types/MovieDetails";
import { TmdbApiKey } from "@/components/utils/Keys";
import { GiFastBackwardButton } from "react-icons/gi";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function MoviePage() {

  const image_url = "https://image.tmdb.org/t/p/w500";  
  const router = useRouter();
  const { id } = useParams();
  const [singleMovie, setSingleMovie] = useState<MovieDetailInterface | null>(
    null
  );
  const [isError, setIsError] = useState<any | null>(null);

  const getSingleMovie = async () => {
    try {

      const movieRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`);
      const result = (await movieRes.json()) as MovieDetailInterface;
      setSingleMovie(result);
    } catch (error) {
      setIsError(isError);
    }
  };
  useEffect(() => {
    getSingleMovie();
  }, [id]);

  return (
    <>
      <div>
        <GiFastBackwardButton onClick={() => router.push("/")}/>
        <span>back to home page</span>
      </div>
      <div className="">
        <img src={`${image_url}${singleMovie?.poster_path}`} alt={singleMovie?.title} width='90px'/>
        <p>{singleMovie?.title}</p>
        <p>{new Date (singleMovie?.release_date|| '').toDateString()}</p>
        <p>{singleMovie?.overview}</p>
        <p>{singleMovie?.genres.map((genre)=>genre.name).join(',')}</p>
        <p>{singleMovie?.belongs_to_collection?.name}</p>
        <p>{singleMovie?.original_language}</p>
      </div>
    </>
  );
}


/*
you can write words inside react icns because they dont render children
<GiFastBackwardButton>
  Back to home page
</GiFastBackwardButton>
*/