import { useState } from "react";
import { useEffect } from "react";

function PokemonApplication() {
  const [pokemons, setpokemons] = useState([]);
  const [valdepokemon, setvaldepokemon] = useState("");
  const [pokemoninfo, setpokemoninfo] = useState(null);
  const [felmeddelande, setfelmeddelande] = useState("");

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((response) => response.json())
      .then((data) => {
        setpokemons(data.results);
      });
  }, []);

  async function getPokemon() {
    if (valdepokemon === "") {
      setfelmeddelande("Du har inte gjort något val, försök igen!");
      setpokemoninfo(null);
    } else {
      try {
        setfelmeddelande("");
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon/" + valdepokemon,
        );
        const data = await response.json();
        setpokemoninfo(data);
      } catch (error) {
        setfelmeddelande("Kunde inte hämta Pokémon, försök igen!");
        setpokemoninfo(null);
        console.error(error);
      }
    }
  }

  return (
    <>
      <h1>Pokemon Application.</h1>

      <select onChange={(event) => setvaldepokemon(event.target.value)}>
        <option value="">Ditt val</option>

        {pokemons.map((element) => (
          <option key={element.name}>{element.name}</option>
        ))}
      </select>

      <button onClick={getPokemon}>Get Pokemon</button>
      <p className="erorr-message">{felmeddelande}</p>
      {pokemoninfo && (
        <div  className="pokemon-card">
     
       <p>Namn: <span className="pokemon-name">{pokemoninfo?.name}</span></p>
      {pokemoninfo && (
        <p>
          {pokemoninfo?.types?.length === 1 ? "Type: " : "Types: "}
          {pokemoninfo?.types
            ?.map((element) => {
              return element.type.name;
            })
            .join(", ")}
        </p>
      )}

      {pokemoninfo && <p>Vikt: {pokemoninfo?.weight}</p>}
      {pokemoninfo && <p>Längd: {pokemoninfo?.height}</p>}
      {pokemoninfo && (
        <img
          src={pokemoninfo?.sprites?.front_default}
          alt={pokemoninfo?.name}
        />
         )}
          
        </div>
     
    
      )}
    
    </>
  );
}

export default PokemonApplication;
