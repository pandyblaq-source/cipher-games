<script>
  import { link } from 'svelte-spa-router';
  import { user } from '../stores/auth.js';

  let isEditing = false;
  let editedUser = {};

  $: if ($user) {
    editedUser = { ...$user };
  }

  function handleSave() {
    user.set(editedUser);
    isEditing = false;
  }
</script>

<div class="bg-dark min-h-screen py-8">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold text-white mb-8">My Profile</h1>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Profile Card -->
      <div class="bg-dark-light p-6 rounded-lg">
        <img src={$user.avatar} alt={$user.username} class="w-full rounded-lg mb-4" />
        <h2 class="text-white text-2xl font-bold">{$user.username}</h2>
        <p class="text-gray-400 mb-4">{$user.email}</p>
        <button
          on:click={() => (isEditing = !isEditing)}
          class="w-full bg-primary hover:bg-purple-600 text-white py-2 rounded-lg transition font-semibold"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <!-- Profile Info -->
      <div class="lg:col-span-2">
        {#if !isEditing}
          <div class="space-y-6">
            <!-- Account Info -->
            <div class="bg-dark-light p-6 rounded-lg">
              <h3 class="text-white text-xl font-bold mb-4">Account Information</h3>
              <div class="space-y-4">
                <div>
                  <p class="text-gray-400 text-sm">USERNAME</p>
                  <p class="text-white text-lg">{$user.username}</p>
                </div>
                <div>
                  <p class="text-gray-400 text-sm">EMAIL</p>
                  <p class="text-white text-lg">{$user.email}</p>
                </div>
              </div>
            </div>

            <!-- Friends -->
            <div class="bg-dark-light p-6 rounded-lg">
              <h3 class="text-white text-xl font-bold mb-4">Friends</h3>
              {#if $user.friends.length > 0}
                <div class="space-y-2">
                  {#each $user.friends as friend}
                    <div class="flex items-center justify-between">
                      <p class="text-white">{friend}</p>
                      <button class="text-red-400 hover:text-red-600 transition">Remove</button>
                    </div>
                  {/each}
                </div>
              {:else}
                <p class="text-gray-400">No friends yet. Add some friends to see them here!</p>
              {/if}
            </div>

            <!-- Game Library -->
            <div class="bg-dark-light p-6 rounded-lg">
              <h3 class="text-white text-xl font-bold mb-4">Game Library</h3>
              <p class="text-gray-400">You have 12 games in your library.</p>
              <a use:link href="/store" class="text-primary hover:text-accent transition mt-4 inline-block">
                Browse More Games →
              </a>
            </div>
          </div>
        {:else}
          <div class="bg-dark-light p-6 rounded-lg">
            <h3 class="text-white text-xl font-bold mb-4">Edit Profile</h3>
            <div class="space-y-4">
              <div>
                <label class="text-gray-300 mb-2 block">Username</label>
                <input
                  type="text"
                  bind:value={editedUser.username}
                  class="w-full px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label class="text-gray-300 mb-2 block">Email</label>
                <input
                  type="email"
                  bind:value={editedUser.email}
                  class="w-full px-4 py-2 bg-dark text-white rounded-lg border border-dark-lighter focus:border-primary focus:outline-none"
                />
              </div>
              <div class="flex gap-4">
                <button
                  on:click={handleSave}
                  class="flex-1 bg-primary hover:bg-purple-600 text-white py-2 rounded-lg transition font-semibold"
                >
                  Save Changes
                </button>
                <button
                  on:click={() => (isEditing = false)}
                  class="flex-1 bg-dark hover:bg-dark-lighter text-white py-2 rounded-lg transition font-semibold border border-dark-lighter"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>
