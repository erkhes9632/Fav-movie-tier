"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function Page() {
  const [movies, setMovies] = useState([]);
  const [inputValue, setInputValue] = useState({
    MovieName: "",
    ImageURL: "",
    Tier: "",
  });
  const tiers = ["S", "A", "B", "C", "F"];

  //
  //
  //

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    if (name === "MovieName") {
      setInputValue({ ...inputValue, MovieName: value });
    } else if (name === "ImageURL") {
      setInputValue({ ...inputValue, ImageURL: value });
    } else if (name === "Tier") {
      setInputValue({ ...inputValue, Tier: value });
    }
  };

  const addMovie = () => {
    if (inputValue === "") return "";
    const movie = {
      name: inputValue.MovieName,
      img: inputValue.ImageURL,
      tier: inputValue.Tier,
      id: Date.now(),
    };
    setMovies([...movies, movie]);
  };

  const DeleteMovie = (id) => {
    setMovies(
      movies.filter((movie) => {
        return movie.id !== id;
      })
    );
  };

  console.log(movies);
  return (
    <div className="min-h-screen bg-blue-900 p-10">
      <h1 className="text-4xl font-bold text-center text-indigo-400 mb-10">
        🎬 Movie Tier List
      </h1>

      <div className="flex flex-col md:flex-row justify-center text-blue-300 items-center gap-5 mb-10">
        <div className="flex flex-col md:flex-row gap-5 w-full max-w-3xl">
          <Input
            placeholder="Movie Name"
            value={inputValue.MovieName}
            name="MovieName"
            onChange={handleChangeInput}
            className="flex-1"
          />
          <Input
            placeholder="Image URL"
            value={inputValue.ImageURL}
            name="ImageURL"
            onChange={handleChangeInput}
            className="flex-1"
          />
          <select
            className="border border-gray-300 h-10 px-3 rounded-md"
            value={inputValue.Tier}
            name="Tier"
            onChange={handleChangeInput}
          >
            <option value="">Tier</option>
            {tiers.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
          <Button onClick={addMovie} className="text-blue-300 h-10">
            ADD
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-10">
        {tiers.map((tier) => (
          <div key={tier}>
            <h2 className="text-2xl underline border-b-1 font-semibold text-blue-400 mb-4">
              {tier} Tier
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {movies
                .filter((movie) => movie.tier === tier)
                .map((movie) => (
                  <div
                    key={movie.id}
                    className="bg-blue-300 rounded-lg shadow-md overflow-hidden border border-gray-200"
                  >
                    <img
                      src={movie.img}
                      alt={movie.name}
                      className="w-full h-80 object-contain bg-black"
                    />
                    <div className="p-4 flex flex-row justify-between">
                      <h3 className="text-lg font-medium text-gray-800">
                        {movie.name}
                      </h3>
                      <Button
                        onClick={() => DeleteMovie(movie.id)}
                        variant="destructive"
                        className="w-max"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Page;
