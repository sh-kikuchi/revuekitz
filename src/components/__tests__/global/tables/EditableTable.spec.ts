import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import EditableTable from '../../../../components/global/tables/EditableTable.vue'
import type { Column, Row } from '../../../../components/global/tables/EditableTable.vue'

const columns: Column[] = [
  { key: 'name', label: 'Name' },
  { key: 'age', label: 'Age', type: 'number' },
  { key: 'birthday', label: 'Birthday', type: 'date' },
  { key: 'memo', label: 'Memo', type: 'textarea' }
]

const mountTable = (rows: Row[], props: Record<string, unknown> = {}) =>
  mount(EditableTable, {
    props: {
      columns,
      modelValue: rows,
      'onUpdate:modelValue': () => {},
      ...props
    }
  })

describe('EditableTable', () => {
  it('renders a RevueKitz field for each column type', () => {
    const wrapper = mountTable([{ name: 'Alice', age: 20, birthday: '2000-01-01', memo: 'hi' }])

    expect(wrapper.find('input.revuekitz-text-field').exists()).toBe(true)
    expect(wrapper.find('input.revuekitz-number-field').exists()).toBe(true)
    expect(wrapper.find('input.revuekitz-date-field').exists()).toBe(true)
    expect(wrapper.find('textarea.revuekitz-multi-line-field').exists()).toBe(true)
    // aria-label reaches the textarea inside MultiLineField
    expect(wrapper.find('textarea').attributes('aria-label')).toBe('Memo')
  })

  it('emits a new empty row when "Add row" is clicked', async () => {
    const wrapper = mountTable([])

    expect(wrapper.find('.revuekitz-editable-table-empty').text()).toBe('No Data')

    await wrapper.find('.revuekitz-editable-table-add').trigger('click')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([
      [{ name: '', age: '', birthday: '', memo: '' }]
    ])
  })

  it('emits rows without the removed one', async () => {
    const rows: Row[] = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ]
    const wrapper = mountTable(rows)

    await wrapper.findAll('.revuekitz-editable-table-remove')[0].trigger('click')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[{ id: 2, name: 'Bob' }]])
  })

  it('binds id, class and style, and removes the default class with styleReset', () => {
    const wrapper = mountTable([], { id: 'tableId', class: 'my-table', style: 'color: red;' })

    expect(wrapper.attributes('id')).toBe('tableId')
    expect(wrapper.classes()).toEqual(['revuekitz-editable-table', 'my-table'])
    expect(wrapper.attributes('style')).toBe('color: red;')

    const reset = mountTable([], { class: 'my-table', styleReset: true })
    expect(reset.classes()).toEqual(['my-table'])
  })
})

describe('EditableTable (editing)', () => {
  it('updates the row when a cell is edited', async () => {
    const rows: Row[] = [{ name: 'Alice', age: 20, birthday: '', memo: '' }]
    const wrapper = mountTable(rows)

    await wrapper.find('input.revuekitz-text-field').setValue('Bob')

    expect(rows[0].name).toBe('Bob')
  })

  it('keeps the same automatic key when re-rendered', async () => {
    const rows: Row[] = [{ name: 'Alice' }]
    const wrapper = mountTable(rows)
    const input = wrapper.find('input.revuekitz-text-field').element

    await wrapper.setProps({ columns: [...columns] })

    // the same row element is reused, so the input is the same DOM node
    expect(wrapper.find('input.revuekitz-text-field').element).toBe(input)
  })
})
