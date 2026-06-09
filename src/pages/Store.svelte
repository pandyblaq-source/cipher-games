<script>
  import GameCard from '../components/GameCard.svelte';
  import FilterPanel from '../components/FilterPanel.svelte';
  import { store } from '../stores/store.js';

  let games = [];
  let selectedGenres = [];
  let searchQuery = '';
  let sortBy = 'popular';

  store.subscribe((value) => {
    games = value.games;
  });

  $: filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenres.length === 0 || selectedGenres.includes(game.genre);
    return matchesSearch && matchesGenre;
  });
</script>

<div class="bg-dark min-h-screen py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-white mb-4">Game Store</h1>
      <div class="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          bind:value={searchQuery}
          placeholder="Search games..."
          class="flex-1 px-4 py-2 bg-dark-light text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
        />
        <select
          bind:value={sortBy}
          class="px-4 py-2 bg-dark-light text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
        >
          <option value="popular">Most Popular</option>
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Sidebar Filters -->
      <div class="lg:w-64 flex-shrink-0">
        <FilterPanel bind:selectedGenres />
      </div>

      <!-- Games Grid -->
      <div class="flex-1">
        {#if filteredGames.length > 0}
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each filteredGames as game (game.id)}
              <GameCard {game} />
            {/each}
          </div>
        {:else}
          <div class="text-center py-12">
            <p class="text-gray-400 text-lg">No games found matching your criteria.</p>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>
