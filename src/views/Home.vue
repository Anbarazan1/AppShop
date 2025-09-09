<template>
  <div class="home">
    <Navbar />

    <section class="hero">
      <div class="hero-content">
        <h1>Step Into Greatness</h1>
        <p>Discover the latest in Nike footwear and apparel, designed to elevate your performance and style.</p>
        <router-link to="/shop" class="shop-btn">Shop Now</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue";

export default {
  name: "Home",
  components: { Navbar }
};
</script>

<style lang="scss" src="../assets/styles/viewPages/Home.scss"></style>
