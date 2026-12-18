// Shared data for both pages.
// Every Pokémon has the same attacks to start (keep it simple!).
const ATTACKS = [
  { name: "Tackle", damage: 10 },
  { name: "Quick Attack", damage: 15 },
  { name: "Special Move", damage: 20 }
];

const POKEMON = [
  {
    name: "Pikachu",
    health: 100,
    image_url: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    attacks: ATTACKS
  },
  {
    name: "Charmander",
    health: 100,
    image_url: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
    attacks: ATTACKS
  },
  {
    name: "Squirtle",
    health: 100,
    image_url: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
    attacks: ATTACKS
  }
];
