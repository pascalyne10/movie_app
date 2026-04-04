"use client";
import { Film, MoviesResponse } from "@/components/types/MovieTypes";
import { TmdbApiKey } from "@/components/utils/Keys";
//import Image from "next/image";
import { useEffect, useState } from "react";
import Trending from "../movies/trending/page";
import Link from "next/link";

export default function Home() {
  const image_url = "https://image.tmdb.org/t/p/w500";
  const [isloading, setIsLoading] = useState(true);
  const [popular, setPopular] = useState<Film[]>([]);
  //

  const getPopularMovies = async () => {
    setIsLoading(true);

    const popularRes = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${TmdbApiKey}`
    );
    if (!popularRes.ok) throw new Error();

    const data = (await popularRes.json()) as MoviesResponse;
    setPopular(data.results);
    setIsLoading(false);
  };

  useEffect(() => {
    getPopularMovies();
  }, []);

  return (
    <>
      <div className="mt-2">
        <div>
          <input
            className="w-331 block border text-heading text-sm px-10 p-3"
            type="search"
            placeholder="search for any movie, tv show or a person"
          />
        </div>
        <div className="p-15  bg-cyan-500">
          <h1 className="uppercase font-bold text-2xl">welcome.</h1>
          <p>
            Millions of movies, TV shows and people to discover. Explore now.
          </p>
          <input
            className="border rounded w-90 mt-3 rounded-lg p-2"
            type="text"
            placeholder="search for any movie, tv show or a person"
          />
        </div>
      </div>
      <div>
        <div className="m-5 pb-10">
          <Trending />
        </div>
        <div className="">
          <h2 className="font-bold text-3xl">popular</h2>
          <div></div>
          {isloading && (
            <div>
              <div>loading</div>
            </div>
          )}
          <div className="grid grid-cols-6 grid-rows-1 gap-2">
            {popular.slice(0, 16).map((movie, index) => (
              <div key={index} className="p-2 relative">
                {movie.poster_path && (
                  <Link href={`/movies/${movie.id}`}>
                    <img
                      src={`${image_url}${movie.poster_path}`}
                      alt={movie.title}
                      width="50px"
                      className="w-50 object-cover rounded-xl border-solid shadow"
                    />
                  </Link>
                )}
                <div className="ml-3">
                  <p>
                    <span className="uppercase font-bold">title:</span>
                    {movie.title}
                  </p>
                  <p>
                    <span className="uppercase text-m">release date:</span>
                    {movie.release_date}
                  </p>
                  <p className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center rounded-full bg-green-300 text-white font-bold shadow-lg">
                    {Math.round(movie.vote_average)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
