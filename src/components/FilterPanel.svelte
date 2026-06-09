<script>
  export let selectedGenres = [];
  export let selectedPriceRange = [0, 100];
  export let selectedRating = 0;

  const genres = ['Action', 'RPG', 'Puzzle', 'Strategy', 'Sports', 'Adventure', 'Simulation', 'Horror'];
  const priceRanges = [
    { label: 'Under $10', min: 0, max: 10 },
    { label: '$10 - $30', min: 10, max: 30 },
    { label: '$30 - $60', min: 30, max: 60 },
    { label: 'Over $60', min: 60, max: 200 },
  ];

  function toggleGenre(genre) {
    if (selectedGenres.includes(genre)) {
      selectedGenres = selectedGenres.filter((g) => g !== genre);
    } else {
      selectedGenres = [...selectedGenres, genre];
    }
  }
</script>

<div class="bg-dark-light p-6 rounded-lg">
  <!-- Genres -->
  <div class="mb-6">
    <h3 class="text-white font-semibold mb-4">Genres</h3>
    <div class="space-y-2">
      {#each genres as genre}
        <label class="flex items-center text-gray-300 hover:text-white cursor-pointer">
          <input
            type="checkbox"
            checked={selectedGenres.includes(genre)}
            on:change={() => toggleGenre(genre)}
            class="w-4 h-4 rounded accent-primary"
          />
          <span class="ml-2">{genre}</span>
        </label>
      {/each}
    </div>
  </div>

  <!-- Price Range -->
  <div class="mb-6 border-t border-dark-lighter pt-6">
    <h3 class="text-white font-semibold mb-4">Price Range</h3>
    <div class="space-y-2">
      {#each priceRanges as range}
        <label class="flex items-center text-gray-300 hover:text-white cursor-pointer">
          <input type="radio" name="price" class="w-4 h-4 accent-primary" />
          <span class="ml-2">{range.label}</span>
        </label>
      {/each}
    </div>
  </div>

  <!-- Rating -->
  <div class="border-t border-dark-lighter pt-6">
    <h3 class="text-white font-semibold mb-4">Minimum Rating</h3>
    <div class="space-y-2">
      {#each [0, 3, 4, 4.5] as rating}
        <label class="flex items-center text-gray-300 hover:text-white cursor-pointer">
          <input
            type="radio"
            name="rating"
            bind:group={selectedRating}
            value={rating}
            class="w-4 h-4 accent-primary"
          />
          <span class="ml-2">{rating === 0 ? 'Any' : `${rating}+ Stars`}</span>
        </label>
      {/each}
    </div>
  </div>
</div>
