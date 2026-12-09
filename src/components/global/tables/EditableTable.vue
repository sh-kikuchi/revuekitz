<script lang="ts">
export type Column = {
  key: string;
  label: string;
  type?: "text" | "number" | "date" | "textarea";
};
export type Row = Record<string, string | number>;
</script>

<script setup lang="ts">
import { computed } from "vue";
import type { Component, PropType } from "vue";
import DateField from "../fields/DateField.vue";
import MultiLineField from "../fields/MultiLineField.vue";
import NumberField from "../fields/NumberField.vue";
import TextField from "../fields/TextField.vue";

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
  columns: {
    type: Array as PropType<Column[]>,
    required: true,
  },
});

//binding classes
const bindingClass = computed(() => {
  if (props.styleReset == true) {
    return props.class;
  } else {
    return `revuekitz-editable-table ${props.class}`;
  }
});

const fieldComponents: Record<NonNullable<Column["type"]>, Component> = {
  text: TextField,
  number: NumberField,
  date: DateField,
  textarea: MultiLineField,
};

const fieldProps = (col: Column) =>
  col.type === "textarea" ? { rows: 3 } : {};
const rows = defineModel<Row[]>({ required: true });

const autoKeys = new WeakMap<Row, symbol>();
const rowKey = (row: Row): string | number | symbol => {
  if (row.id !== undefined && row.id !== "") return row.id;
  let key = autoKeys.get(row);
  if (key === undefined) {
    key = Symbol("row");
    autoKeys.set(row, key);
  }
  return key;
};

const emptyRow = (): Row =>
  Object.fromEntries(props.columns.map((col) => [col.key, ""]));

const addRow = () => {
  rows.value = [...rows.value, emptyRow()];
};

const removeRow = (index: number) => {
  rows.value = rows.value.filter((_, i) => i !== index);
};
</script>

<template>
  <div :id="props.id" :class="bindingClass" :style="props.style">
    <div class="revuekitz-editable-table-scroll">
      <table class="revuekitz-editable-table-table">
        <thead>
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              class="revuekitz-editable-table-header"
            >
              {{ col.label }}
            </th>
            <th
              class="revuekitz-editable-table-header revuekitz-editable-table-actions"
            >
              <span class="revuekitz-editable-table-visually-hidden"
                >Actions</span
              >
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, index) in rows"
            :key="rowKey(row)"
            class="revuekitz-editable-table-row"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              class="revuekitz-editable-table-cell"
            >
              <component
                :is="fieldComponents[col.type ?? 'text']"
                v-model="row[col.key]"
                v-bind="fieldProps(col)"
                :aria-label="col.label"
              />
            </td>
            <td
              class="revuekitz-editable-table-cell revuekitz-editable-table-actions"
            >
              <button
                type="button"
                class="revuekitz-editable-table-remove"
                :aria-label="`Delete row ${index + 1}`"
                :title="`Delete row ${index + 1}`"
                @click="removeRow(index)"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  aria-hidden="true"
                >
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
            </td>
          </tr>
          <tr v-if="rows.length === 0">
            <td
              :colspan="columns.length + 1"
              class="revuekitz-editable-table-cell revuekitz-editable-table-empty"
            >
              No Data
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <button type="button" class="revuekitz-editable-table-add" @click="addRow">
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
        <path
          d="M12 5v14M5 12h14"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
/* palette: same as the other RevueKitz parts (whitesmoke / #ddd / accent #417bbc) */
.revuekitz-editable-table {
  border: 1px solid #dddddd;
  border-radius: 6px;
  overflow: hidden;
  background-color: #fff;
  font-size: 13px;
  color: #333;
}

.revuekitz-editable-table-scroll {
  overflow-x: auto;
}

.revuekitz-editable-table-table {
  width: 100%;
  border-collapse: collapse;
}

.revuekitz-editable-table-header {
  padding: 8px 10px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: #555;
  background-color: whitesmoke;
  border-bottom: 1px solid #dddddd;
  white-space: nowrap;
}

.revuekitz-editable-table-cell {
  padding: 6px 10px;
  vertical-align: top;
  border-bottom: 1px solid #eeeeee;
  transition: background-color 0.15s ease;
}

.revuekitz-editable-table-row:hover .revuekitz-editable-table-cell {
  background-color: #f8fafc;
}

/* highlight the row being edited */
.revuekitz-editable-table-row:focus-within .revuekitz-editable-table-cell {
  background-color: #f1f6fc;
}
.revuekitz-editable-table-row:focus-within
  .revuekitz-editable-table-cell:first-child {
  box-shadow: inset 3px 0 0 #417bbc;
}

/* fit the RevueKitz fields to the cell width (the look of each field is kept) */
.revuekitz-editable-table-cell :deep(input),
.revuekitz-editable-table-cell :deep(textarea) {
  box-sizing: border-box;
  width: 100%;
  min-width: 6em;
  font: inherit;
  outline: none;
  transition: border-color 0.15s ease;
}
.revuekitz-editable-table-cell :deep(input:focus),
.revuekitz-editable-table-cell :deep(textarea:focus) {
  border-bottom-color: #417bbc;
}

/* MultiLineField wraps its textarea in an inline-block div */
.revuekitz-editable-table-cell :deep(.revuekitz-multi-line-field-wrapper) {
  display: block;
  font-size: inherit;
}

.revuekitz-editable-table-actions {
  width: 44px;
  text-align: center;
  vertical-align: middle;
}

.revuekitz-editable-table-remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 50%;
  color: #999;
  background: transparent;
  cursor: pointer;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}
.revuekitz-editable-table-remove:hover,
.revuekitz-editable-table-remove:focus-visible {
  color: #d64545;
  background-color: rgba(214, 69, 69, 0.1);
}

.revuekitz-editable-table-empty {
  padding: 24px 10px;
  text-align: center;
  color: #888;
}

.revuekitz-editable-table-add {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 8px;
  border: none;
  border-top: 1px dashed #dddddd;
  font: inherit;
  color: #417bbc;
  background-color: transparent;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.revuekitz-editable-table-add:hover,
.revuekitz-editable-table-add:focus-visible {
  background-color: rgba(65, 123, 188, 0.08);
}

.revuekitz-editable-table-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
