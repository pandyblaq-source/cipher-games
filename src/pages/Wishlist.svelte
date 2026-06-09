<script>
  import { link } from 'svelte-spa-router';
  import { store } from '../stores/store.js';
  import { user, removeFromWishlist, addToCart } from '../stores/auth.js';

  let wishlisted = [];

  $: {
    let games = [];
    store.subscribe((storeValue) => {
      games = storeValue.games.filter((g) => $user.wishlisted.includes(g.id));
      wishlisted = games;
    });
  }
</script>

<div class="bg-dark min-h-screen py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold text-white mb-8">My Wishlist</h1>

    {#if wishlisted.length > 0}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each wishlisted as game (game.id)}
          <div class="bg-dark-light rounded-lg overflow-hidden">
            <img src={game.image} alt={game.title} class="w-full h-40 object-cover" />
            <div class="p-4">
              <h3 class="text-white font-semibold">{game.title}</h3>
              <p class="text-gray-400 text-sm mb-2">{game.genre}</p>
              <div class="flex items-center justify-between mb-4">
                <div>
                  <span class="text-gray-400 line-through text-xs">${game.originalPrice}</span>
                  <span class="text-accent font-bold ml-2">${game.price}</span>
                </div>
                <button
                  on:click={() => removeFromWishlist(game.id)}
                  class="text-red-400 hover:text-red-600 transition"
                >
                  ✕
                </button>
              </div>
              <button
                on:click={() => addToCart(game.id)}
                class="w-full bg-primary hover:bg-purple-600 text-white py-2 rounded-lg transition font-semibold text-sm"
              >
                Add to Cart
              </button>
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <div class="text-center py-12">
        <p class="text-gray-400 text-lg mb-6">Your wishlist is empty</p>
        <a use:link href="/store" class="bg-primary hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition font-semibold inline-block">
          Browse Games
        </a>
      </div>
    {/if}
  </div>
</div>
