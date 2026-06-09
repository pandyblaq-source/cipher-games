<script>
  import { params } from 'svelte-spa-router';
  import ReviewSection from '../components/ReviewSection.svelte';
  import { store } from '../stores/store.js';
  import { addToCart } from '../stores/auth.js';

  let game = {};
  let quantity = 1;

  store.subscribe((value) => {
    game = value.games.find((g) => g.id === parseInt($params.id)) || {};
  });

  const mockReviews = [
    {
      id: 1,
      author: 'GamerPro',
      rating: 5,
      date: '2 days ago',
      comment: 'Absolutely amazing game! One of the best RPGs I\'ve ever played.',
      helpful: 142,
    },
    {
      id: 2,
      author: 'ActionFanatic',
      rating: 4,
      date: '1 week ago',
      comment: 'Great gameplay and story, but some bugs at launch.',
      helpful: 89,
    },
  ];
</script>

{#if game.id}
  <div class="bg-dark min-h-screen py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Game Header -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <!-- Game Image -->
        <div class="lg:col-span-1">
          <img
            src={game.image}
            alt={game.title}
            class="w-full rounded-lg shadow-lg"
          />
          <button
            on:click={() => addToCart(game.id)}
            class="w-full mt-4 bg-primary hover:bg-purple-600 text-white py-3 rounded-lg transition font-semibold text-lg"
          >
            Add to Cart
          </button>
        </div>

        <!-- Game Info -->
        <div class="lg:col-span-2">
          <h1 class="text-4xl font-bold text-white mb-4">{game.title}</h1>
          <div class="flex items-center mb-4">
            <span class="text-yellow-400 text-2xl">⭐ {game.rating}</span>
            <span class="text-gray-400 ml-4">({game.reviews} reviews)</span>
          </div>

          <!-- Price Info -->
          <div class="bg-dark-light p-6 rounded-lg mb-6">
            <div class="flex items-center mb-4">
              <span class="text-gray-400 line-through text-xl">${game.originalPrice}</span>
              <span class="text-accent font-bold ml-4 text-4xl">${game.price}</span>
              <span class="text-primary font-bold ml-4 text-xl">-{game.discount}%</span>
            </div>
          </div>

          <!-- Game Details -->
          <div class="space-y-4 mb-6">
            <div>
              <h3 class="text-gray-400 text-sm">GENRE</h3>
              <p class="text-white text-lg font-semibold">{game.genre}</p>
            </div>
            <div>
              <h3 class="text-gray-400 text-sm">DEVELOPER</h3>
              <p class="text-white text-lg font-semibold">{game.developer}</p>
            </div>
            <div>
              <h3 class="text-gray-400 text-sm">RELEASE DATE</h3>
              <p class="text-white text-lg font-semibold">{game.releaseDate}</p>
            </div>
            <div>
              <h3 class="text-gray-400 text-sm">DESCRIPTION</h3>
              <p class="text-white text-lg">{game.description}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Reviews Section -->
      <ReviewSection reviews={mockReviews} gameId={game.id} />
    </div>
  </div>
{:else}
  <div class="bg-dark min-h-screen flex items-center justify-center">
    <p class="text-white text-2xl">Game not found</p>
  </div>
{/if}
