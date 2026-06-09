<script>
  import { link } from 'svelte-spa-router';
  import GameCard from '../components/GameCard.svelte';
  import { store } from '../stores/store.js';

  let games = [];
  store.subscribe((value) => {
    games = value.games.slice(0, 6);
  });
</script>

<div class="bg-gradient-to-b from-dark-light to-dark">
  <!-- Hero Section -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
    <div class="text-center">
      <h1 class="text-5xl sm:text-6xl font-bold text-white mb-6">
        Welcome to <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Cipher Games</span>
      </h1>
      <p class="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
        Your ultimate destination for PC and console games. Discover, buy, and play thousands of games.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a use:link href="/store" class="bg-primary hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold transition">
          Explore Store
        </a>
        <button class="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-lg font-semibold transition">
          Learn More
        </button>
      </div>
    </div>
  </section>

  <!-- Featured Games -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h2 class="text-3xl font-bold text-white mb-8">Featured Games</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each games as game (game.id)}
        <GameCard {game} />
      {/each}
    </div>
  </section>

  <!-- Categories Section -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-dark-lighter">
    <h2 class="text-3xl font-bold text-white mb-8">Browse by Genre</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      {#each ['Action', 'RPG', 'Strategy', 'Puzzle'] as genre}
        <a use:link href="/store" class="bg-dark-light hover:bg-purple-900 p-6 rounded-lg text-center transition">
          <p class="text-white font-semibold text-lg">{genre}</p>
        </a>
      {/each}
    </div>
  </section>

  <!-- Features Section -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-dark-lighter">
    <h2 class="text-3xl font-bold text-white mb-8">Why Choose Cipher Games?</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="bg-dark-light p-6 rounded-lg">
        <div class="text-3xl mb-4">🎮</div>
        <h3 class="text-white font-semibold mb-2">Huge Selection</h3>
        <p class="text-gray-400">Browse thousands of games from indie developers to AAA studios.</p>
      </div>
      <div class="bg-dark-light p-6 rounded-lg">
        <div class="text-3xl mb-4">💰</div>
        <h3 class="text-white font-semibold mb-2">Great Deals</h3>
        <p class="text-gray-400">Find daily discounts and seasonal sales on your favorite games.</p>
      </div>
      <div class="bg-dark-light p-6 rounded-lg">
        <div class="text-3xl mb-4">👥</div>
        <h3 class="text-white font-semibold mb-2">Community</h3>
        <p class="text-gray-400">Connect with millions of gamers and share your experiences.</p>
      </div>
    </div>
  </section>
</div>
