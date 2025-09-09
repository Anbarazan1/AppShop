<template>
  <div class="cart-view">
    <Navbar />

    <h1>Your Cart</h1>

    <div v-if="cartItems.length" class="cart-items">
      <div v-for="item in cartItems" :key="item._id" class="cart-item">
        <router-link :to="`/product/${item.productId || item._id}`">
          <img :src="item.image" :alt="item.name" class="cart-image" />
        </router-link>

        <div class="cart-details">
          <h3>{{ item.name }}</h3>
          <p>Size: {{ item.size }}</p>
          <p>Price: ${{ item.price }}</p>

          <div class="qty-controls">
            <button @click="updateQty(item._id, item.qty - 1)" :disabled="item.qty <= 1">−</button>
            <span>{{ item.qty }}</span>
            <button @click="updateQty(item._id, item.qty + 1)">+</button>
          </div>

          <button class="remove-btn" @click="removeItem(item._id)">Remove</button>
        </div>
      </div>

      <div class="cart-summary">
        <p><strong>Total:</strong> ${{ totalPrice }}</p>
        <button @click="toggleCheckout" class="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>

    <div v-else class="empty-cart">
      <p>Your cart is empty.</p>
      <router-link to="/shop" class="back-btn">← Back to Shop</router-link>
    </div>

    <div v-if="showCheckout && cartItems.length" class="checkout-form">
      <h2>Checkout</h2>
      <form @submit.prevent="placeOrder">
        <input v-model="order.name" placeholder="Name" required />
        <input v-model="order.address" placeholder="Address" required />
        <input type="tel" :value="order.phone" @input="formatPhoneInput" @keypress="blockNonDigits" maxlength="12"
          pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" placeholder="Phone (e.g. 123-456-7890)" required />
        <p v-if="phoneError" class="error-msg">{{ phoneError }}</p>

        
        <select v-model="order.payment" required>
          <option disabled value="">Select Payment Method</option>
          <option>Cash on Delivery</option>
          <option>Card</option>
          <option>UPI</option>
        </select>

        <button type="submit">Place Order</button>
      </form>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Navbar from "../components/Navbar.vue";

export default {
  name: "CartView",
  components: { Navbar },
  data() {
    return {
      cartItems: [],
      showCheckout: false,
      phoneError: "",
      order: {
        name: "",
        address: "",
        phone: "",
        payment: ""
      }
    };
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    }
  },
  methods: {
    fetchCart() {
      axios
        .get("http://localhost:3000/api/cart")
        .then((res) => {
          this.cartItems = res.data;
          if (this.cartItems.length === 0) this.showCheckout = false;
        })
        .catch((err) => {
          console.error("Error fetching cart:", err);
        });
    },
    updateQty(id, qty) {
      axios
        .put(`http://localhost:3000/api/cart/${id}`, { qty })
        .then(() => this.fetchCart())
        .catch((err) => {
          console.error("Error updating quantity:", err);
        });
    },
    removeItem(id) {
      axios
        .delete(`http://localhost:3000/api/cart/${id}`)
        .then(() => this.fetchCart())
        .catch((err) => {
          console.error("Error removing item:", err);
        });
    },
    toggleCheckout() {
      this.showCheckout = !this.showCheckout;
    },
    formatPhoneInput(event) {
      let raw = event.target.value.replace(/\D/g, "");
      if (raw.length > 10) raw = raw.slice(0, 10);
      if (raw.length > 6) {
        raw = `${raw.slice(0, 3)}-${raw.slice(3, 6)}-${raw.slice(6)}`;
      } else if (raw.length > 3) {
        raw = `${raw.slice(0, 3)}-${raw.slice(3)}`;
      }
      this.order.phone = raw;
    },
    blockNonDigits(event) {
      const char = String.fromCharCode(event.which);
      if (!/[0-9]/.test(char)) event.preventDefault();
    },
    validatePhone(phone) {
      const digits = phone.replace(/\D/g, "");
      if (digits.length !== 10 || /(.)\1{4,}/.test(digits)) return false;
      return true;
    },
    async placeOrder() {
      if (!this.validatePhone(this.order.phone)) {
        this.phoneError = "Invalid phone number format";
        return;
      }

      const phoneDigits = this.order.phone.replace(/\D/g, "");

      const orderData = {
        items: this.cartItems.map(({ _id, size, qty }) => ({
          id: _id,
          size,
          qty
        })),
        name: this.order.name.trim(),
        address: this.order.address.trim(),
        phone: phoneDigits,
        payment: this.order.payment
      };

      console.log("📦 Sending order:", orderData);

      try {
        const res = await axios.post("http://localhost:3000/api/order", orderData);
        alert("✅ Order placed successfully!");
        this.cartItems = [];
        this.showCheckout = false;
      } catch (err) {
        console.error("❌ Order error:", err.response?.data || err.message);
        alert(err.response?.data?.error || "Failed to place order.");
      }
    }
  },
  mounted() {
    this.fetchCart();
  }
};
</script>

<style lang="scss" src="../assets/styles/viewPages/Cart.scss"></style>
