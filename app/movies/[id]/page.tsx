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
        `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`
      );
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
      <div className="m-10">
        <div>
          <GiFastBackwardButton onClick={() => router.push("/")} color="blue" size='30px' />
          back to home page
        </div>
        <div className="bg-gray-300 p-6 rounded-xl shadow-md flex flex-col md:flex-row gap-6">
          <img
            src={`${image_url}${singleMovie?.poster_path}`}
            alt={singleMovie?.title}
            className="w-full md:w-1/3 max-w-sm rounded-lg shadow object-contain"
          />
          <div className="flex-1 space-y-2 pt-20">
            <h1 className="font-bold uppercase text-3xl ">
              {singleMovie?.title}
            </h1>
            <p>
              {" "}
              <span className="font-bold uppercase">release date:</span>
              {new Date(singleMovie?.release_date || "").toDateString()}
            </p>
            <p>
              <span className="font-bold uppercase">overview:</span>{" "}
              {singleMovie?.overview}
            </p>
            <p>
              <span className="font-bold uppercase">genre:</span>{" "}
              {singleMovie?.genres.map((genre) => genre.name).join(",")}
            </p>
            <p>
              <span className="font-bold uppercase">collection:</span>
              {singleMovie?.belongs_to_collection?.name}
            </p>
            <p>
              <span className="font-bold uppercase">language:</span>
              {singleMovie?.original_language}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

/*
you can write words inside react icons because they dont render children
<GiFastBackwardButton>
  Back to home page
</GiFastBackwardButton>
*/
