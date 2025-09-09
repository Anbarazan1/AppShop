<template>
  <nav class="navbar">
    <div class="left">
      <router-link to="/" class="nav-link">Home</router-link>
    </div>
    <div class="right">
      <router-link v-if="showShopLink" to="/shop" class="nav-link">Shop</router-link>
      <router-link to="/cart" class="nav-link">Cart</router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  props: {
    showShopLink: {
      type: Boolean,
      default: true
    }
  }
};
</script>


<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #111;
  color: white;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.left,
.right {
  display: flex;
  align-items: center;
}

.nav-logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.nav-link {
  color: white;
  text-decoration: none;
  margin-left: 1.5rem;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #f0f0f0;
}
</style>
