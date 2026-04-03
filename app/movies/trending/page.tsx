
'use client'
import { Film } from "@/components/types/MovieTypes";
import { TmdbApiKey } from "@/components/utils/Keys";
import axios from "axios";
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
  useEffect(()=>{
    getTrending()
  },[])

  return (
    <>
      <div className="">
        <h2 className="text-center font-bold">trending movies</h2>
        {isloading && (
          <div>
            <div>loading</div>
          </div>
        )}
        <div>
          {trending.slice(0, 14).map((movie, index) => (
            <div key={index}>
              {movie.poster_path && (
                <img
                  src={`${image_url}${movie.poster_path}`}
                  alt={movie.title}
                  width="50px"
                />
              )}
              <p>{movie.title}</p>
              <p>{movie.release_date}</p>
              <p>{movie.popularity}</p>
              <p>{movie.overview.slice(0, 150)}</p>
              
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
