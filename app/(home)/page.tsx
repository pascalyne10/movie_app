
'use client'
import { Film, MoviesResponse } from "@/components/types/MovieTypes";
import { TmdbApiKey } from "@/components/utils/Keys";
//import Image from "next/image";
import { useEffect, useState } from "react";
import Trending from "../movies/trending/page";
import Link from "next/link";

export default function Home() {

  const image_url='https://image.tmdb.org/t/p/w500'
  const[isloading, setIsLoading]=useState(true)
  const [popular,setPopular]=useState<Film[]>([])
  //
  

  const getPopularMovies= async()=>{
    setIsLoading(true)

    const popularRes= await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${TmdbApiKey}`)
    if(!popularRes.ok)throw new Error

    const data= await popularRes.json() as MoviesResponse
    setPopular(data.results)
    setIsLoading(false)
  } 

  useEffect(()=>{
    getPopularMovies()
  },[])

  return (
    <>
      <div>
        <div>
          <input type="text" placeholder="search for any movie, tv show or a person" />
        </div>
        <div className="">
          <h1>welcome.</h1>
          <p>
            Millions of movies, TV shows and people to discover. Explore now.
          </p>
        </div>
        <div className="">
          <input type="text" placeholder="search for any movie, tv show or a person" />
        </div>
      </div>
      <div>
        <div className="">
          <Trending/>
        </div>
        <div className="">
          <h2 className="text-center font-bold">popular</h2>
          {isloading && <div>
            <div>loading</div>
            </div>}
            <div>
              {popular.slice(0,14).map((movie,index)=>(
                <div key={index}>
                  {movie.poster_path &&(
                    <Link href={`/movies/${movie.id}`}><img src={`${image_url}${movie.poster_path}`} alt={movie.title} width='50px'/>
                  </Link>)}
                  <p>{movie.title}</p>
                  <p>{movie.release_date}</p>
                  <p>{movie.popularity}</p>
                  <p>{movie.overview.slice(0,150)}</p>
                </div>
              ))}
            </div>
        </div>
      </div>
    </>
  );
}
