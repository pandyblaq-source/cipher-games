<script>
  import { link } from 'svelte-spa-router';
  import { store } from '../stores/store.js';
  import { cartCount, isLoggedIn } from '../stores/auth.js';

  let showMenu = false;
  let searchQuery = '';

  function handleSearch() {
    console.log('Searching for:', searchQuery);
  }
</script>

<nav class="bg-dark-light border-b border-dark-lighter">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo -->
      <div class="flex-shrink-0">
        <a use:link href="/" class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <span class="text-white font-bold">CG</span>
          </div>
          <span class="text-xl font-bold text-white hidden sm:inline">Cipher Games</span>
        </a>
      </div>

      <!-- Search Bar -->
      <div class="hidden md:flex flex-1 max-w-md mx-8">
        <input
          type="text"
          bind:value={searchQuery}
          on:keyup={handleSearch}
          placeholder="Search games..."
          class="w-full px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
        />
      </div>

      <!-- Nav Links -->
      <div class="hidden md:flex items-center space-x-6">
        <a use:link href="/" class="text-gray-300 hover:text-white transition">Home</a>
        <a use:link href="/store" class="text-gray-300 hover:text-white transition">Store</a>
        {#if $isLoggedIn}
          <a use:link href="/profile" class="text-gray-300 hover:text-white transition">Profile</a>
          <a use:link href="/wishlist" class="text-gray-300 hover:text-white transition">Wishlist</a>
        {/if}
      </div>

      <!-- Right Icons -->
      <div class="flex items-center space-x-4">
        {#if $isLoggedIn}
          <a use:link href="/cart" class="relative text-gray-300 hover:text-white transition">
            🛒
            {#if $cartCount > 0}
              <span class="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {$cartCount}
              </span>
            {/if}
          </a>
        {/if}
        <button
          on:click={() => (showMenu = !showMenu)}
          class="md:hidden text-gray-300 hover:text-white"
        >
          ☰
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    {#if showMenu}
      <div class="md:hidden pb-4 border-t border-dark-lighter">
        <input
          type="text"
          placeholder="Search games..."
          class="w-full px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none mb-4"
        />
        <a use:link href="/" class="block py-2 text-gray-300 hover:text-white">Home</a>
        <a use:link href="/store" class="block py-2 text-gray-300 hover:text-white">Store</a>
        {#if $isLoggedIn}
          <a use:link href="/profile" class="block py-2 text-gray-300 hover:text-white">Profile</a>
          <a use:link href="/wishlist" class="block py-2 text-gray-300 hover:text-white">Wishlist</a>
        {/if}
      </div>
    {/if}
  </div>
</nav>

<style>
  :global(.active) {
    color: #10b981 !important;
  }
</style>
