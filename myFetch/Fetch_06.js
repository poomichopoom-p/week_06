const url ='https://pokeapi.co/api/v2/pokemon/venusaur'


fetch(url)
.then ((response)=>
{ 
     if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }
    return response.json();

})
.then((pokemon)=>{
    console.log("Name:", pokemon.name);
    console.log("Height:", pokemon.height);
    console.log("Weight:", pokemon.weight);
    console.log("stats:",pokemon.ststs.map())
    console.log(
      "Abilities:",
      pokemon.abilities.map((item) => item.ability.name),
    );
})