<script>
  export let reviews = [];
  export let gameId = '';

  let newReview = {
    rating: 5,
    comment: '',
  };

  function submitReview() {
    if (newReview.comment.trim()) {
      console.log('Submitted review:', newReview);
      newReview = { rating: 5, comment: '' };
    }
  }
</script>

<div class="bg-dark-light p-6 rounded-lg mt-8">
  <h2 class="text-white text-2xl font-bold mb-6">Reviews</h2>

  <!-- Submit Review -->
  <div class="bg-dark p-4 rounded-lg mb-6">
    <h3 class="text-white font-semibold mb-4">Write a Review</h3>
    <div class="mb-4">
      <label class="text-gray-300 mb-2 block">Rating</label>
      <div class="flex space-x-2">
        {#each [1, 2, 3, 4, 5] as star}
          <button
            on:click={() => (newReview.rating = star)}
            class={`text-2xl transition ${
              star <= newReview.rating ? 'text-yellow-400' : 'text-gray-600'
            }`}
          >
            ★
          </button>
        {/each}
      </div>
    </div>
    <textarea
      bind:value={newReview.comment}
      placeholder="Share your thoughts about this game..."
      class="w-full px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none mb-4"
      rows="3"
    />
    <button
      on:click={submitReview}
      class="bg-primary hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition font-semibold"
    >
      Submit Review
    </button>
  </div>

  <!-- Reviews List -->
  <div class="space-y-4">
    {#each reviews as review}
      <div class="bg-dark p-4 rounded-lg">
        <div class="flex items-center justify-between mb-2">
          <div>
            <p class="text-white font-semibold">{review.author}</p>
            <p class="text-gray-400 text-sm">{review.date}</p>
          </div>
          <div class="text-yellow-400 text-lg">★ {review.rating}</div>
        </div>
        <p class="text-gray-300">{review.comment}</p>
        <div class="flex items-center mt-3 text-gray-400 text-sm space-x-4">
          <button class="hover:text-accent transition">👍 Helpful ({review.helpful})</button>
          <button class="hover:text-accent transition">👎 Not helpful</button>
        </div>
      </div>
    {/each}
  </div>
</div>
