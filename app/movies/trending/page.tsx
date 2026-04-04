"use client";
import { Film } from "@/components/types/MovieTypes";
import { TmdbApiKey } from "@/components/utils/Keys";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Trending() {
  const image_url = "https://image.tmdb.org/t/p/w500";
  const [trending, setTresnding] = useState<Film[]>([]);
  const [isloading, setIsLoading] = useState(true);

  const getTrending = async () => {
    setIsLoading(false);
    try {
      const trendingRes = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${TmdbApiKey}`
      );
      setTresnding(trendingRes.data.results);
    } catch (error) {
      setIsLoading(false);
      console.error("error getting trending movies");
    }
  };
  useEffect(() => {
    getTrending();
  }, []);

  return (
    <>
      <div className="">
        <h2 className="capitalize font-bold text-3xl">trending movies</h2>
        {isloading && (
          <div>
            <div className="text-center text-xl">loading</div>
          </div>
        )}
        <div className="grid grid-cols-6 grid-rows-1 gap-2  ">
          {trending.slice(0, 10).map((movie, index) => (
            <div key={index} className=" p-2 relative">
              <Link href={`/movies/${movie.id}`}>
                {movie.poster_path && (
                  <img
                    src={`${image_url}${movie.poster_path}`}
                    alt={movie.title}
                    className="w-50 object-cover rounded-xl border-solid shadow"
                  />
                )}
                <div className="ml-3 ">
                  <p>
                    <span className="font-bold uppercase">title:</span>
                    {movie.title}
                  </p>
                  <p>
                    <span className="font-bold uppercase">release Date:</span>{" "}
                    {movie.release_date}
                  </p>
                  <p className="absolute top-2 right-2 w-20 h-10 flex items-center justify-center rounded-full bg-green-300 text-white font-bold shadow-lg">
                    <span></span>
                    {movie.popularity}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
