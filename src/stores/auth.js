import { writable, derived } from 'svelte/store';

const initialUser = {
  id: 1,
  username: 'PlayerOne',
  email: 'player@cipher-games.com',
  avatar: 'https://via.placeholder.com/150',
  isLoggedIn: true,
  friends: [],
  wishlisted: [],
};

export const user = writable(initialUser);
export const isLoggedIn = writable(true);
export const cartItems = writable([]);
export const cartCount = derived(cartItems, ($items) => $items.length);

export function addToWishlist(gameId) {
  user.update((u) => {
    if (!u.wishlisted.includes(gameId)) {
      u.wishlisted = [...u.wishlisted, gameId];
    }
    return u;
  });
}

export function removeFromWishlist(gameId) {
  user.update((u) => {
    u.wishlisted = u.wishlisted.filter((id) => id !== gameId);
    return u;
  });
}

export function addToCart(gameId) {
  cartItems.update((items) => [...items, gameId]);
}

export function removeFromCart(gameId) {
  cartItems.update((items) => items.filter((id) => id !== gameId));
}
