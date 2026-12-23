<script setup lang="ts">
import { ref, shallowRef, reactive, computed, type PropType } from 'vue'
import PaginateList from '../lists/PaginateList.vue'
import TextField from '../fields/TextField.vue'
import CheckBoxField from '../fields/CheckBoxField.vue'

type State = {
  message: string
  search: string
}

const state = reactive<State>({
  message: 'Search/Filter In TabPanelle',
  search: ''
})

const props = defineProps({
  searchMode: {
    type: Boolean,
    default: true
  },
  paginationMode: {
    type: Boolean,
    default: true
  },
  headers: {
    type: Array,
    default: () => ['date', 'title', 'content']
  },
  items: {
    type: Array,
    default: () => [
      { date: '2024-07-01', title: 'Title 1', content: 'Content 1' },
      { date: '2024-07-02', title: 'Title 2', content: 'Content 2' },
      { date: '2024-07-03', title: 'Title 3', content: 'Content 3' },
      { date: '2024-07-04', title: 'Title 4', content: 'Content 4' },
      { date: '2024-07-05', title: 'Title 5', content: 'Content 5' }
    ]
  },
  steps: {
    type: [String, Number],
    default: 3
  },
  sortType: {
    type: String,
    default: 'desc'
  },
  striped: {
    type: Boolean,
    default: true
  },
  selectable: {
    type: Boolean,
    default: true
  },
  tableWidth: {
    type: String,
    default: ''
  },
  columnWidths: {
    type: Array as PropType<string[]>,
    default: () => []
  }
})

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const highlight = (text: unknown) => {
  if (text === null || text === undefined || typeof text === 'boolean') {
    return ''
  }

  const searchText = String(text)
  const searchWord = state.search.trim()

  if (!searchWord) {
    return escapeHtml(searchText)
  }

  const escaped = searchWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  const re = new RegExp(`(${escaped})`, 'ig')

  return searchText
    .split(re)
    .map((part, i) =>
      i % 2 === 1
        ? `<span style="background-color:yellow;font-weight:bold">${escapeHtml(part)}</span>`
        : escapeHtml(part)
    )
    .join('')
}

const sortTypes = ref<Record<string, 'asc' | 'desc'>>({})
props.headers.forEach((header: any) => {
  sortTypes.value[header] = props.sortType as 'asc' | 'desc'
})

const activeSort = ref<{ column: string; order: 'asc' | 'desc' } | null>(null)

const sortColumn = (columnName: string) => {
  const current = sortTypes.value[columnName] || props.sortType
  const next = current === 'asc' ? 'desc' : 'asc'

  sortTypes.value[columnName] = next
  activeSort.value = { column: columnName, order: next }
}

// search -> sort -> paginate, always starting from all items
const searchedItems = computed(() => {
  const items = props.items as object[]
  const searchWord = state.search.trim()
  if (searchWord === '') return items
  return items.filter((item) =>
    Object.values(item).some(
      (value) => value !== null && value !== undefined && String(value).includes(searchWord)
    )
  )
})

const sortedItems = computed(() => {
  if (!activeSort.value) return searchedItems.value
  const { column, order } = activeSort.value
  const direction = order === 'asc' ? 1 : -1

  // copy before sorting so that the parent's array is not changed
  return [...searchedItems.value].sort((a: any, b: any) => {
    if (a[column] > b[column]) return direction
    if (a[column] < b[column]) return -direction
    return 0
  })
})

const page = ref(1)
const displayedItems = computed(() => {
  if (!props.paginationMode) return sortedItems.value
  const steps = Number(props.steps)
  return sortedItems.value.slice((page.value - 1) * steps, page.value * steps)
})

const emit = defineEmits(['update:modelValue'])

const selectedItems = shallowRef<object[]>([])
const allSelected = computed(
  () =>
    displayedItems.value.length > 0 &&
    displayedItems.value.every((item) => selectedItems.value.includes(item))
)

const updateSelection = (items: object[]) => {
  selectedItems.value = items
  emit('update:modelValue', items)
}

const toggleItemSelection = (item: object, isSelected: boolean) => {
  const others = selectedItems.value.filter((i) => i !== item)
  updateSelection(isSelected ? [...others, item] : others)
}

// select / unselect the displayed rows; the selection on other pages is kept
const toggleSelectAll = (isChecked: boolean) => {
  const others = selectedItems.value.filter((i) => !displayedItems.value.includes(i))
  updateSelection(isChecked ? [...others, ...displayedItems.value] : others)
}
</script>

<template>
  <div v-if="searchMode" class="revuekitz-data-table-textfield-area">
    <label>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="black">
        <path
          d="M15.5 14h-.79l-.28-.27
            A6.471 6.471 0 0 0 16 9.5
            6.5 6.5 0 1 0 9.5 16
            a6.471 6.471 0 0 0 4.23-1.57l.27.28v.79l5 5
            1.5-1.5-5-5zM9.5 14
            A4.5 4.5 0 1 1 14 9.5
            4.505 4.505 0 0 1 9.5 14z"
        />
      </svg>
    </label>
    <TextField :text="state.search" v-model="state.search" />
  </div>
  <div class="revuekitz-data-table" :class="{ striped: props.striped }">
    <table
      :class="{
        selectable: props.selectable,
        'default-width': !props.tableWidth,
        'fixed-layout': props.columnWidths.length > 0
      }"
      :style="props.tableWidth ? { width: props.tableWidth } : {}"
    >
      <colgroup v-if="props.columnWidths.length">
        <col v-if="props.selectable" style="width: 40px" />
        <col
          v-for="(width, colIndex) in props.columnWidths"
          :key="colIndex"
          :style="{ width: width }"
        />
      </colgroup>
      <thead>
        <tr>
          <th v-if="props.selectable">
            <CheckBoxField
              @change="toggleSelectAll(($event.target as HTMLInputElement).checked)"
              :checked="allSelected"
            />
          </th>
          <th v-for="(header, headerIndex) in props.headers" :key="headerIndex">
            {{ header }}
            <span class="sort-btn" @click="sortColumn(header as string)">
              {{ sortTypes[header as string] === 'desc' ? '△' : '▼' }}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(obj, index) in displayedItems" :key="index">
          <td v-if="props.selectable">
            <CheckBoxField
              :checked="selectedItems.includes(obj)"
              @change="toggleItemSelection(obj, ($event.target as HTMLInputElement).checked)"
            />
          </td>
          <td
            v-for="(val, valIndex) in Object.values(obj)"
            :key="valIndex"
            v-html="highlight(val)"
            v-show="valIndex < props.headers.length"
          ></td>
        </tr>
      </tbody>
    </table>
    <div v-if="paginationMode" class="pagination-area">
      <PaginateList
        :key="state.search"
        @changePage="page = $event"
        :items="sortedItems"
        :steps="props.steps"
      ></PaginateList>
    </div>
  </div>
</template>

<style scoped>
label {
  margin-right: 5px;
}

.revuekitz-data-table-textfield-area {
  display: flex;
  justify-content: center;
  margin-bottom: 5px;
}

.revuekitz-data-table {
  position: relative;
  overflow: auto;
  align-items: flex-start;
}

.revuekitz-data-table > table {
  margin: 0 auto;
  border-collapse: collapse;
}
.revuekitz-data-table > table.default-width {
  max-width: 1200px;
  min-width: 360px;
}
.revuekitz-data-table > table.fixed-layout {
  table-layout: fixed;
}

.revuekitz-data-table > table td,
th {
  text-align: left;
  padding: 4px;
  text-wrap: wrap;
}
.revuekitz-data-table > table:not(.fixed-layout) td,
.revuekitz-data-table > table:not(.fixed-layout) th {
  min-width: 40px;
  max-width: 200px;
}
.revuekitz-data-table table.selectable th:first-child,
.revuekitz-data-table table.selectable td:first-child {
  width: 40px;
  max-width: 40px;
  margin: 0 auto;
}
.revuekitz-data-table > table td {
  border-bottom: 1px solid #dddddd;
  font-size: 12px;
  word-wrap: break-word;
}

.revuekitz-data-table.striped table tbody tr:nth-child(even),
.revuekitz-data-table.striped table thead tr {
  background-color: whitesmoke;
}

.revuekitz-data-table > .pagination-area {
  display: flex;
  justify-content: center;
}
.sort-btn {
  font-size: 10px;
}
</style>
