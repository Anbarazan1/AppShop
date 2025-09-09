<template>
    <div v-if="visible" class="toast">{{ message }}</div>
</template>

<script>
export default {
    data() {
        return {
            visible: false,
            message: ""
        };
    },
    methods: {
        show(msg) {
            this.message = msg;
            this.visible = true;
            clearTimeout(this._timer);
            this._timer = setTimeout(() => this.visible = false, 3000);
        }
    }
};
</script>

<style scoped>
.toast {
    position: fixed;
    top: 1rem;
    right: 1rem;
    background: #000;
    color: #fff;
    padding: 0.5rem 1rem;
    /* ✅ Smaller padding */
    border-radius: 6px;
    font-size: 0.85rem;
    /* ✅ Smaller font */
    max-width: 220px;
    /* ✅ Limit width */
    white-space: normal;
    word-break: break-word;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    animation: fadeInOut 3s ease forwards;
}

@keyframes fadeInOut {
    0% {
        opacity: 0;
        transform: translateY(-10px);
    }

    10% {
        opacity: 1;
        transform: translateY(0);
    }

    90% {
        opacity: 1;
    }

    100% {
        opacity: 0;
        transform: translateY(-10px);
    }
}
</style>
