<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    /**
     * true / false: controlled by the parent.
     * undefined (omitted): shown until the window `load` event fires.
     */
    show?: boolean;
    /**
     * Milliseconds to wait before showing.
     * If loading finishes within this time, nothing is shown (prevents flicker).
     */
    delay?: number;
  }>(),
  { show: undefined, delay: 0 },
);

const pageLoading = ref<boolean>(true);

// whether loading is in progress (before applying delay)
const active = computed<boolean>(() => props.show ?? pageLoading.value);

// whether the overlay is actually displayed (after applying delay)
const visible = ref<boolean>(active.value && props.delay <= 0);

let delayTimer: ReturnType<typeof setTimeout> | undefined;

const clearDelayTimer = () => {
  if (delayTimer !== undefined) {
    clearTimeout(delayTimer);
    delayTimer = undefined;
  }
};

const update = (isActive: boolean) => {
  clearDelayTimer();
  if (!isActive) {
    visible.value = false;
    return;
  }
  if (props.delay <= 0) {
    visible.value = true;
    return;
  }
  delayTimer = setTimeout(() => {
    delayTimer = undefined;
    visible.value = true;
  }, props.delay);
};

watch(active, update);

const onLoad = () => {
  pageLoading.value = false;
};

onMounted(() => {
  // timers are started on the client only (safe for SSR)
  if (active.value && !visible.value) {
    update(true);
  }
  if (document.readyState === "complete") {
    onLoad();
  } else {
    window.addEventListener("load", onLoad, { once: true });
  }
});

onBeforeUnmount(() => {
  clearDelayTimer();
  window.removeEventListener("load", onLoad);
});
</script>
<template>
  <Transition name="loading-fade">
    <div v-if="visible" class="loading" role="status" aria-live="polite" aria-busy="true">
      <div class="loading__loader">
        <slot></slot>
      </div>
    </div>
  </Transition>
</template>
<style scoped>
.loading {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(255, 255, 255, 0.7);
}

.loading__loader {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 18px;
}

.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.4s ease;
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
</style>
