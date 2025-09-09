<template>
  <div>
    <Navbar />

    <div v-if="product" class="product-view">
      <!-- 🖼 Left Panel: Thumbnails + Main Image -->
      <div class="left-panel">
        <div class="thumbnail-column">
          <img v-for="(img, index) in product.images" :key="index" :src="img" :alt="'Thumbnail ' + (index + 1)"
            class="thumbnail" @mouseover="changeMainImage(img)" />
        </div>

        <div class="main-image-wrapper">
          <!-- <button class="nav-btn left" @click="prevImage">‹</button> -->
          <img :src="mainImage" :alt="product.name" class="main-image" />
          <!-- <button class="nav-btn right" @click="nextImage">›</button> -->
        </div>
      </div>

      <!-- 📋 Right Panel: Info + Size Selector -->
      <div class="right-panel">
        <h1 class="product-name">{{ product.name }}</h1>
        <p class="price">${{ product.price }}</p>
        <p class="description">{{ product.description }}</p>

        <!-- 👟 Size Selector -->
        <div class="size-select-row">
          <div class="size-header">
            <span>Select Size</span>
            <span class="size-guide-text" @click="showSizeGuide = !showSizeGuide">Size Guide</span>
          </div>

          <div class="size-selector">
            <div v-for="size in sizes" :key="size.label" :class="[
              'size-option',
              { selected: size.label === selectedSize },
              { disabled: !size.available }
            ]" @click="selectSize(size)" :title="!size.available ? 'Out of stock' : ''">
              {{ size.label }}
            </div>
          </div>
        </div>

        <!-- 📏 Size Chart -->
        <div v-if="showSizeGuide" class="size-chart">
          <h4>Size Chart</h4>
          <table>
            <thead>
              <tr>
                <th>Size</th>
                <th>Foot Length (cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="size in sizeChart" :key="size.label">
                <td>{{ size.label }}</td>
                <td>{{ size.length }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <br /><br />
        <button @click="addToCart" class="add-btn" :disabled="!selectedSize">
          Add to Cart
        </button>

        <!-- 📦 Product Details -->
        <div class="product-details">
          <h3>Highlight</h3>
          <p>{{ product.Highlight }}</p>

          <div v-if="product.Details?.length">
            <h4>Product Details</h4>
            <ul>
              <li><strong>Color Shown:</strong> {{ product.Details[0]["Colour Shown"] }}</li>
              <li><strong>Style:</strong> {{ product.Details[0].Style }}</li>
              <li><strong>Country/Region of Origin:</strong> {{ product.Details[0]["Country/Region of Origin"] }}</li>
            </ul>
          </div>
        </div>

        <router-link to="/shop" class="back-btn">← Back to Shop</router-link>
      </div>

      <!-- 🛒 Cart Popup -->
      <div v-if="showPopup" class="cart-popup">
        <img :src="popupItem.image" :alt="popupItem.name" />
        <div class="popup-details">
          <h3>{{ popupItem.name }}</h3>
          <p>Size: {{ popupItem.size }}</p>
          <p>${{ popupItem.price }}</p>
          <div class="popup-actions">
            <router-link to="/cart" class="btn">View Cart</router-link>
            <router-link to="/checkout" class="btn">Checkout</router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- ❌ Fallback -->
    <div v-else class="not-found">
      <p>Product not found.</p>
    </div>
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue";
import { products } from "../data/products.js";
import axios from "axios";

export default {
  name: "ProductView",
  props: ["id"],
  components: { Navbar },
  data() {
    return {
      product: null,
      selectedSize: "",
      mainImage: "",
      currentImageIndex: 0,
      showSizeGuide: false,
      showPopup: false,
      popupItem: {},
      defaultSizes: [
        { label: "6", available: true },
        { label: "7", available: true },
        { label: "8", available: true },
        { label: "9", available: true },
        { label: "10", available: true }
      ],
      sizeChart: [
        { label: "6", length: "24.0" },
        { label: "7", length: "25.0" },
        { label: "8", length: "26.0" },
        { label: "9", length: "27.0" },
        { label: "10", length: "28.0" }
      ]
    };
  },
  computed: {
    sizes() {
      return this.defaultSizes;
    }
  },
  created() {
    const productId = parseInt(this.id);
    this.product = products.find((p) => p.id === productId);
    if (this.product) {
      this.mainImage = this.product.images[0];
      this.currentImageIndex = 0;
    }
  },
  methods: {
    changeMainImage(img) {
      this.mainImage = img;
      this.currentImageIndex = this.product.images.indexOf(img);
    },
    nextImage() {
      this.currentImageIndex =
        (this.currentImageIndex + 1) % this.product.images.length;
      this.mainImage = this.product.images[this.currentImageIndex];
    },
    prevImage() {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + this.product.images.length) %
        this.product.images.length;
      this.mainImage = this.product.images[this.currentImageIndex];
    },
    selectSize(size) {
      if (size.available) {
        this.selectedSize = size.label;
      }
    },
    addToCart() {
      if (!this.selectedSize) {
        alert("Please select a size before adding to cart.");
        return;
      }

      const cartItem = {
        productId: String(this.product.id),
        name: this.product.name,
        price: this.product.price,
        image: this.product.images[0],
        size: this.selectedSize,
        qty: 1
      };

      axios
        .post("http://localhost:3000/api/cart", cartItem)
        .then(() => {
          this.popupItem = cartItem;
          this.showPopup = true;
          setTimeout(() => {
            this.showPopup = false;
          }, 3000);
        })
        .catch((err) => {
          console.error("Add to cart failed:", err);
          alert("Failed to add item to cart.");
        });
    }
  }
};
</script>

<style lang="scss" src="../assets/styles/viewPages/ProductView.scss"></style>
