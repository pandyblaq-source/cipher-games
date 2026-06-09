<script>
  import { link } from 'svelte-spa-router';
  import { addToWishlist } from '../stores/auth.js';

  export let game = {};

  let isWishlisted = false;

  function toggleWishlist() {
    isWishlisted = !isWishlisted;
    addToWishlist(game.id);
  }
</script>

<div class="bg-dark-light rounded-lg overflow-hidden hover:shadow-lg transition transform hover:scale-105">
  <!-- Game Image -->
  <a use:link href="/game/{game.id}" class="block relative overflow-hidden h-48">
    <img
      src={game.image}
      alt={game.title}
      class="w-full h-full object-cover hover:scale-110 transition"
    />
    <div class="absolute top-2 right-2 bg-primary px-3 py-1 rounded-full text-xs font-semibold">
      {game.discount}% OFF
    </div>
  </a>

  <!-- Game Info -->
  <div class="p-4">
    <a use:link href="/game/{game.id}" class="text-white font-semibold hover:text-accent transition">
      {game.title}
    </a>
    <p class="text-gray-400 text-sm mt-1">{game.genre}</p>

    <!-- Rating -->
    <div class="flex items-center mt-2 text-yellow-400 text-sm">
      <span>⭐ {game.rating}</span>
      <span class="text-gray-400 ml-2">({game.reviews} reviews)</span>
    </div>

    <!-- Price -->
    <div class="flex items-center justify-between mt-4">
      <div>
        <span class="text-gray-400 line-through text-sm">${game.originalPrice}</span>
        <span class="text-accent font-bold ml-2 text-lg">${game.price}</span>
      </div>
      <button
        on:click={toggleWishlist}
        class={`text-xl transition ${
          isWishlisted ? 'text-accent' : 'text-gray-400 hover:text-accent'
        }`}
      >
        ♥
      </button>
    </div>

    <!-- Add to Cart Button -->
    <button class="w-full mt-4 bg-primary hover:bg-purple-600 text-white py-2 rounded-lg transition font-semibold">
      Add to Cart
    </button>
  </div>
</div>

<style>
</style>
