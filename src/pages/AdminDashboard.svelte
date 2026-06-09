<script>
  import { store } from '../stores/store.js';

  let games = [];
  let stats = {
    totalRevenue: '$125,450',
    totalSales: '3,247',
    activeUsers: '5,832',
    newUsers: '342',
  };

  store.subscribe((value) => {
    games = value.games;
  });

  let showAddGame = false;
  let newGame = {
    title: '',
    genre: '',
    price: 0,
    discount: 0,
  };
</script>

<div class="bg-dark min-h-screen py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {#each Object.entries(stats) as [key, value]}
        <div class="bg-dark-light p-6 rounded-lg">
          <p class="text-gray-400 text-sm uppercase mb-2">{key.replace(/([A-Z])/g, ' $1')}</p>
          <p class="text-white text-3xl font-bold">{value}</p>
        </div>
      {/each}
    </div>

    <!-- Game Management -->
    <div class="bg-dark-light rounded-lg p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-white text-2xl font-bold">Manage Games</h2>
        <button
          on:click={() => (showAddGame = !showAddGame)}
          class="bg-primary hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition font-semibold"
        >
          {showAddGame ? 'Cancel' : 'Add Game'}
        </button>
      </div>

      {#if showAddGame}
        <div class="bg-dark p-4 rounded-lg mb-6 space-y-4">
          <input
            type="text"
            placeholder="Game Title"
            bind:value={newGame.title}
            class="w-full px-4 py-2 bg-dark-light text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            placeholder="Genre"
            bind:value={newGame.genre}
            class="w-full px-4 py-2 bg-dark-light text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
          />
          <input
            type="number"
            placeholder="Price"
            bind:value={newGame.price}
            class="w-full px-4 py-2 bg-dark-light text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
          />
          <input
            type="number"
            placeholder="Discount %"
            bind:value={newGame.discount}
            class="w-full px-4 py-2 bg-dark-light text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
          />
          <button class="w-full bg-accent hover:bg-green-600 text-white py-2 rounded-lg transition font-semibold">
            Add Game
          </button>
        </div>
      {/if}

      <!-- Games Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="border-b border-dark-lighter">
            <tr>
              <th class="pb-4 text-gray-400 text-sm">Title</th>
              <th class="pb-4 text-gray-400 text-sm">Genre</th>
              <th class="pb-4 text-gray-400 text-sm">Price</th>
              <th class="pb-4 text-gray-400 text-sm">Discount</th>
              <th class="pb-4 text-gray-400 text-sm">Rating</th>
              <th class="pb-4 text-gray-400 text-sm">Actions</th>
            </tr>
          </thead>
          <tbody class="space-y-2">
            {#each games as game}
              <tr class="border-b border-dark-lighter hover:bg-dark transition">
                <td class="py-4 text-white">{game.title}</td>
                <td class="py-4 text-gray-300">{game.genre}</td>
                <td class="py-4 text-white">${game.price}</td>
                <td class="py-4 text-accent">{game.discount}%</td>
                <td class="py-4 text-yellow-400">⭐ {game.rating}</td>
                <td class="py-4 space-x-2">
                  <button class="text-blue-400 hover:text-blue-300 transition">Edit</button>
                  <button class="text-red-400 hover:text-red-300 transition">Delete</button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
