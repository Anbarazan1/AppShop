<template>
  <div class="shop">
    <Navbar :showShopLink="false" />

    <h1>Shop Our Collection</h1>

    <div class="filter-bar">
      <label for="category">Filter by Category:</label>
      <select v-model="selectedCategory" id="category">
        <option>All</option>
        <option>Running</option>
        <option>Basketball</option>
        <option>Lifestyle</option>
        <option>Training</option>
      </select>
    </div>

    <div class="products-grid">
      <div v-for="product in filteredProducts" :key="product.id" class="product-card" @click="goToProduct(product.id)">
        <img :src="product.image" :alt="product.name" />
        <h3>{{ product.name }}</h3>
        <p class="price">${{ product.price }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue";

export default {
  name: "Shop",
  components: { Navbar },
  data() {
    return {
      selectedCategory: "All",
      products: [
        {
          id: 1,
          name: "Jordan CMFT Era",
          price: 29.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/c2b8ed08-1699-4183-9d10-1fb8d3b27625/JORDAN+CMFT+ERA.png",
          catagory: "Lifestyle"
        },
        {
          id: 2,
          name: "Jordan Franchise",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/baee598e-eb48-4c8a-ab29-b22ed36e448a/JORDAN+FRANCHISE+SLIDE+SH.png",
          catagory: "Shower Slides"
        },
        {
          id: 3,
          name: "Air Jordan 1 Retro Low 'LNY'",
          price: 79.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/542ba823-491a-4ee6-8628-f053335d6db7/AIR+JORDAN+1+RETRO+LOW+OG+CNY.png",
          catagory: "Lifestyle"
        },
        {
          id: 4,
          name: "Jordan ADG 5",
          price: 39.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/ccf29bc7-646d-4579-b212-50b99d525556/JORDAN+ADG+5.png",
          catagory: "Golf Shoes"
        },
        {
          id: 5,
          name: "Tatum 3 PF 'Tunnel Walk'",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/614ef248-504e-4309-b1c6-42d0de52a9cf/JORDAN+TATUM+3+PF.png",
          catagory: "Basketball"
        },
        {
          id: 6,
          name: "Air Jordan 1 Mid",
          price: 69.99, image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/288a2235-54ce-4f8e-a133-0117cbc381b4/AIR+JORDAN+1+MID.png",
          catagory: "Lifestyle"
        },
        {
          id: 7, name: "A'One EP",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/d2e64b1f-7bdf-479e-b333-c56938a6e90b/A%27ONE+EP.png",
          catagory: "A'ja Wilson Basketball"
        },
        {
          id: 8,
          name: "Nike Dunk Low Retro SE",
          price: 79.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/44ab6f86-7091-44a4-a939-6ff1ef34d818/NIKE+DUNK+LOW+RETRO+SE.png",
          catagory: "Lifestyle"
        },
        {
          id: 9,
          name: "Nike Air Max 90 Premium",
          price: 89.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/063f4140-d173-4f7c-a6ae-14f3b9bdfd72/AIR+MAX+90+PRM.png",
          catagory: "Lifestyle"
        },
        {
          id: 10,
          name: "Nike Field General",
          price: 79.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/c535aa42-6c9d-43ad-8ab7-d0b825a49dce/NIKE+FIELD+GENERAL.png",
          catagory: "Lifestyle"
        },
        {
          id: 11,
          name: "Nike Terra Manta",
          price: 69.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/07701dd2-9b3c-420e-9a84-4daca526a88b/NIKE+TERRA+MANTA.png",
          catagory: "Lifestyle"
        },
        {
          id: 12,
          name: "NIKE P-6000 SE",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a05eff1a-5d79-4071-b772-edaf41d1af59/NIKE+P-6000+SE.png",
          catagory: "Lifestyle"
        },
        {
          id: 13,
          name: "Nike Shox TL",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/9fec6d74-9c5a-456f-9759-71eb4177d20e/NIKE+SHOX+TL+PRINT.png",
          catagory: "Lifestyle"
        },
        {
          id: 14,
          name: "Nike Air Max TL 2.5",
          price: 39.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2ac907d7-8464-41e8-8cfb-b4660ad8378a/AIR+MAX+TL+2.5.png",
          catagory: "Lifestyle"
        },
        {
          id: 15,
          name: "Nike Gato SE",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/88b2cd18-4d0e-4a20-8f67-b65bb4248cc4/NIKE+GATO+SE.png",
          catagory: "Lifestyle"
        },
        {
          id: 16,
          name: "Nike Gato",
          price: 69.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/c5dd98c5-c8b0-465d-a93f-d9038030d6b5/NIKE+GATO.png",
          catagory: "Lifestyle"
        },
        {
          id: 17,
          name: "Nike Air Force 1 Low Retro",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e39e1b20-764a-42c2-a502-68113ae82e57/AIR+FORCE+1+LOW+RETRO.png",
          catagory: "Lifestyle"
        },
        {
          id: 18,
          name: "Nike Air Max 90 Essential+",
          price: 79.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e2e74aab-ad9a-4a3d-a42e-b2637df29033/AIR+MAX+90+ESS%2B.png",
          catagory: "Lifestyle"
        },
        {
          id: 19,
          name: "Nike Calm RealTree",
          price: 39.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/428edf4d-f1c5-4e46-936a-5107763d60c0/NIKE+CALM+MULE+-+REALTREE.png",
          catagory: "Men's Mules"
        },
        {
          id: 20,
          name: "Nike Calm RealTree",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1eea62c-2891-4623-a9bd-410c4be02f24/NIKE+CALM+SLIDE+-+REALTREE.png",
          catagory: "Men's Slides"
        },
        {
          id: 21,
          name: "Nike Air Pegasus Wave SE",
          price: 69.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/de6c75db-f67d-44f0-8c86-acf787fbf8d3/NIKE+AIR+PEGASUS+WAVE+SE.png",
          catagory: "Lifestyle"
        },
        {
          id: 22,
          name: "Nike Air Max Portal",
          price: 69.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e0824665-41c5-409e-9c05-b029b5b3d2ff/W+NIKE+AIR+MAX+PORTAL.png",
          catagory: "Lifestyle"
        },
        {
          id: 23,

          name: "Nike Zoom Vomero 5 SE",
          price: 59.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/957bec4c-1e7b-49db-b8e3-35f5b9e15b66/NIKE+ZOOM+VOMERO+5.png",
          catagory: "Lifestyle"
        },
        {
          id: 24,
          name: "Nike Killshot 2",
          price: 69.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2d00d4b2-aa68-46dd-ab17-ee57016944db/KILLSHOT+2.png",
          catagory: "Lifestyle"
        },
        {
          id: 25,
          name: "Air Jordan 1 Low G",
          price: 69.99,
          image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/4dcd9f93-1594-48b7-9c5d-d4bebee011ed/AIR+JORDAN+1+LOW+G.png",
          catagory: "Lifestyle"
        }
      ]
    };
  },
  computed: {
    filteredProducts() {
      if (this.selectedCategory === "All") return this.products;
      return this.products.filter(
        (p) => p.category === this.selectedCategory
      );
    }
  },
  methods: {
    goToProduct(id) {
      this.$router.push(`/product/${id}`);
    }
  }
};
</script>

<style lang="scss" src="../assets/styles/viewPages/Shop.scss"></style>
