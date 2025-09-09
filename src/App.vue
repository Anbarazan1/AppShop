<template>
  <div id="app">
    <router-view />
    <Toast ref="toast" />
  </div>
</template>

<script>
import Toast from "./components/Toast.vue";

export default {
  name: "App",
  components: { Toast },
  methods: {
    // expose to children via $root
    $showToast(msg) {
      this.$refs.toast.show(msg);
    }
  }
};
</script>
