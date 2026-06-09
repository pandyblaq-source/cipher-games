<script>
  import Router from 'svelte-spa-router';
  import { wrap } from 'svelte-spa-router/wrap';
  import Navigation from './components/Navigation.svelte';
  import Footer from './components/Footer.svelte';

  // Pages
  import Home from './pages/Home.svelte';
  import Store from './pages/Store.svelte';
  import GameDetails from './pages/GameDetails.svelte';
  import Cart from './pages/Cart.svelte';
  import Checkout from './pages/Checkout.svelte';
  import Profile from './pages/Profile.svelte';
  import Wishlist from './pages/Wishlist.svelte';
  import AdminDashboard from './pages/AdminDashboard.svelte';

  const routes = {
    '/': Home,
    '/store': Store,
    '/game/:id': GameDetails,
    '/cart': Cart,
    '/checkout': Checkout,
    '/profile': Profile,
    '/wishlist': Wishlist,
    '/admin': AdminDashboard,
    '*': Home,
  };
</script>

<main class="bg-dark min-h-screen flex flex-col">
  <Navigation />
  <div class="flex-grow">
    <Router {routes} />
  </div>
  <Footer />
</main>

<style global>
  @import 'tailwindcss/base';
  @import 'tailwindcss/components';
  @import 'tailwindcss/utilities';

  :global(body) {
    margin: 0;
    padding: 0;
    background-color: #111827;
    color: #f3f4f6;
  }

  :global(*) {
    box-sizing: border-box;
  }
</style>
