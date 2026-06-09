<script>
  import { link } from 'svelte-spa-router';
  import { store } from '../stores/store.js';
  import { cartItems, removeFromCart } from '../stores/auth.js';

  let cartGames = [];
  let total = 0;

  $: {
    store.subscribe((storeValue) => {
      cartGames = storeValue.games.filter((g) => $cartItems.includes(g.id));
      total = cartGames.reduce((sum, game) => sum + game.price, 0);
    });
  }
</script>

<div class="bg-dark min-h-screen py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold text-white mb-8">Shopping Cart</h1>

    {#if cartGames.length > 0}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2">
          <div class="space-y-4">
            {#each cartGames as game (game.id)}
              <div class="bg-dark-light p-4 rounded-lg flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <img src={game.image} alt={game.title} class="w-16 h-20 rounded object-cover" />
                  <div>
                    <h3 class="text-white font-semibold">{game.title}</h3>
                    <p class="text-gray-400">{game.genre}</p>
                  </div>
                </div>
                <div class="flex items-center space-x-4">
                  <div class="text-white text-lg font-bold">${game.price}</div>
                  <button
                    on:click={() => removeFromCart(game.id)}
                    class="text-red-400 hover:text-red-600 transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
            {/each}
          </div>
        </div>

        <!-- Cart Summary -->
        <div class="bg-dark-light p-6 rounded-lg h-fit sticky top-4">
          <h2 class="text-white text-2xl font-bold mb-6">Order Summary</h2>
          <div class="space-y-4 mb-6 border-b border-dark-lighter pb-6">
            <div class="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div class="flex justify-between text-gray-300">
              <span>Tax</span>
              <span>${(total * 0.1).toFixed(2)}</span>
            </div>
            <div class="flex justify-between text-gray-300">
              <span>Shipping</span>
              <span>Free</span>
            </div>
          </div>
          <div class="flex justify-between text-white text-xl font-bold mb-6">
            <span>Total</span>
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>
          <a use:link href="/checkout" class="w-full bg-primary hover:bg-purple-600 text-white py-3 rounded-lg transition font-semibold text-center block">
            Proceed to Checkout
          </a>
        </div>
      </div>
    {:else}
      <div class="text-center py-12">
        <p class="text-gray-400 text-lg mb-6">Your cart is empty</p>
        <a use:link href="/store" class="bg-primary hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition font-semibold inline-block">
          Continue Shopping
        </a>
      </div>
    {/if}
  </div>
</div>
