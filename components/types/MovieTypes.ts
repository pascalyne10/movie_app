
  export interface Film{
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    id: number;
    original_language: OriginalLanguage;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date:string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}
  
enum OriginalLanguage {
    En = "en",
    Hi = "hi",
    Nl = "nl",
    Ru = "ru",
}

export interface MoviesResponse {
    page: number;
    results: Film[];
    total_pages: number;
    total_results: number;
}