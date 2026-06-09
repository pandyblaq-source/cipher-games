<script>
  import { link } from 'svelte-spa-router';
  import { cartItems } from '../stores/auth.js';

  let formData = {
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    country: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  };

  let orderPlaced = false;

  function handleCheckout() {
    orderPlaced = true;
    cartItems.set([]);
    setTimeout(() => {
      window.location.hash = '#/';
    }, 3000);
  }
</script>

<div class="bg-dark min-h-screen py-8">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    {#if !orderPlaced}
      <h1 class="text-4xl font-bold text-white mb-8">Checkout</h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Checkout Form -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Billing Address -->
          <div class="bg-dark-light p-6 rounded-lg">
            <h2 class="text-white text-xl font-bold mb-4">Billing Address</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                bind:value={formData.firstName}
                class="px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="Last Name"
                bind:value={formData.lastName}
                class="px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                bind:value={formData.email}
                class="col-span-2 px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="Address"
                bind:value={formData.address}
                class="col-span-2 px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="City"
                bind:value={formData.city}
                class="px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
              <input
                type="text"
                placeholder="Country"
                bind:value={formData.country}
                class="px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <!-- Payment Method -->
          <div class="bg-dark-light p-6 rounded-lg">
            <h2 class="text-white text-xl font-bold mb-4">Payment Method</h2>
            <div class="space-y-4">
              <input
                type="text"
                placeholder="Card Number"
                bind:value={formData.cardNumber}
                class="w-full px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
              />
              <div class="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  bind:value={formData.cardExpiry}
                  class="px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  bind:value={formData.cardCVC}
                  class="px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="bg-dark-light p-6 rounded-lg h-fit">
          <h2 class="text-white text-xl font-bold mb-4">Order Summary</h2>
          <div class="space-y-4 mb-6 border-b border-dark-lighter pb-6">
            <div class="flex justify-between text-gray-300">
              <span>Items</span>
              <span>$59.97</span>
            </div>
            <div class="flex justify-between text-gray-300">
              <span>Tax</span>
              <span>$6.00</span>
            </div>
          </div>
          <div class="flex justify-between text-white text-lg font-bold mb-6">
            <span>Total</span>
            <span>$65.97</span>
          </div>
          <button
            on:click={handleCheckout}
            class="w-full bg-primary hover:bg-purple-600 text-white py-3 rounded-lg transition font-semibold"
          >
            Complete Purchase
          </button>
          <a use:link href="/cart" class="w-full mt-3 border-2 border-gray-400 text-gray-300 hover:text-white py-3 rounded-lg transition font-semibold text-center block">
            Back to Cart
          </a>
        </div>
      </div>
    {:else}
      <div class="text-center py-12">
        <div class="text-6xl mb-4">✓</div>
        <h1 class="text-4xl font-bold text-white mb-4">Order Confirmed!</h1>
        <p class="text-gray-400 text-lg mb-8">Thank you for your purchase. Your games are now available in your library.</p>
        <a use:link href="/" class="bg-primary hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition font-semibold inline-block">
          Return to Home
        </a>
      </div>
    {/if}
  </div>
</div>
