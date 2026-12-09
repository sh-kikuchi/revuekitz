<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";

const props = defineProps({
  id: {
    type: String,
    default: "",
  },
  class: {
    type: String,
    default: "",
  },
  style: {
    type: [String, Object],
    default: "",
  },
  styleReset: {
    type: Boolean,
    default: false,
  },
  // code to display and copy
  code: {
    type: String,
    required: true,
  },
  // language label shown in the header
  lang: {
    type: String,
    default: "",
  },
  // wrap long lines
  wrap: {
    type: Boolean,
    default: false,
  },
  // optional style for each part (string or object)
  headerStyle: {
    type: [String, Object],
    default: "",
  },
  bodyStyle: {
    type: [String, Object],
    default: "",
  },
});

const emit = defineEmits<{
  copied: [value: string];
  error: [error: unknown];
}>();

//binding classes
const bindingClass = computed(() => {
  const wrapClass = props.wrap ? "revuekitz-code-snippet-wrap" : "";
  if (props.styleReset == true) {
    return `${props.class} ${wrapClass}`;
  } else {
    return `revuekitz-code-snippet ${wrapClass} ${props.class}`;
  }
});

const copied = ref<boolean>(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const copy = async () => {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied.value = false), 1500);
    emit("copied", props.code);
  } catch (e) {
    emit("error", e);
  }
};

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div :id="props.id" :class="bindingClass" :style="props.style">
    <div class="revuekitz-code-snippet-header" :style="props.headerStyle">
      <span class="revuekitz-code-snippet-lang">{{ props.lang }}</span>
      <button
        type="button"
        class="revuekitz-code-snippet-copy"
        :aria-label="copied ? 'Copied' : 'Copy'"
        :title="copied ? 'Copied!' : 'Copy'"
        @click="copy"
      >
        <!-- copied: check mark -->
        <svg v-if="copied" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <!-- default: copy icon (two overlapping squares) -->
        <svg v-else viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="12"
            height="12"
            rx="2"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          />
          <path
            d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          />
        </svg>
      </button>
    </div>
    <pre
      class="revuekitz-code-snippet-body"
      :style="props.bodyStyle"
    ><code>{{ props.code }}</code></pre>
  </div>
</template>

<style scoped>
.revuekitz-code-snippet {
  color: #000;
  margin-top: 10px;
  border-radius: 6px;
  overflow: hidden;
}

.revuekitz-code-snippet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  font-size: 12px;
  background-color: rgb(205, 213, 222);
}

.revuekitz-code-snippet-wrap .revuekitz-code-snippet-body {
  white-space: pre-wrap;
  word-break: break-all;
}

.revuekitz-code-snippet-lang {
  text-transform: uppercase;
}

.revuekitz-code-snippet-body,
.revuekitz-code-snippet-body code {
  color: inherit; /* override global pre / code colors */
}

.revuekitz-code-snippet-body {
  margin: 0;
  background-color: rgb(225, 231, 238);
  padding: 12px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.6;
}

.revuekitz-code-snippet-copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  color: inherit; /* the icon follows the color set by headerStyle */
  background: transparent;
}

/* tint with the header text color, so it is visible on dark backgrounds too */
.revuekitz-code-snippet-copy:hover,
.revuekitz-code-snippet-copy:focus-visible {
  background: color-mix(in srgb, currentColor 15%, transparent);
}
</style>
