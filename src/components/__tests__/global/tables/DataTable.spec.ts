import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import DataTable from '../../../global/tables/DataTable.vue'

const mountTable = async (items: object[], headers: string[]) => {
  const wrapper = mount(DataTable, {
    props: { items, headers, steps: 10, selectable: false }
  })
  await nextTick()
  return wrapper
}

describe('DataTable.vue', () => {
  it('renders cell text as plain text, not HTML', async () => {
    const wrapper = await mountTable(
      [{ name: '<img src=x onerror="alert(1)">', note: '<b>bold</b>' }],
      ['name', 'note']
    )

    expect(wrapper.find('tbody img').exists()).toBe(false)
    expect(wrapper.find('tbody b').exists()).toBe(false)
    const cells = wrapper.findAll('tbody td')
    expect(cells[0]!.text()).toBe('<img src=x onerror="alert(1)">')
    expect(cells[1]!.text()).toBe('<b>bold</b>')
  })

  it('escapes HTML around and inside the search highlight', async () => {
    const wrapper = await mountTable([{ name: '<script>alert(1)</script>' }], ['name'])

    await wrapper.find('input').setValue('alert')
    await nextTick()

    const cell = wrapper.find('tbody td')
    expect(cell.find('script').exists()).toBe(false)
    expect(cell.find('span').text()).toBe('alert')
    expect(cell.text()).toBe('<script>alert(1)</script>')
  })

  it('renders null, undefined and boolean values as empty cells', async () => {
    const wrapper = await mountTable([{ a: null, b: undefined, c: true }], ['a', 'b', 'c'])

    const cells = wrapper.findAll('tbody td')
    expect(cells.map((c) => c.text())).toEqual(['', '', ''])
  })
})

describe('DataTable.vue (sort and selection)', () => {
  const items = [
    { name: 'b', no: 2 },
    { name: 'a', no: 1 },
    { name: 'c', no: 3 }
  ]
  const mountSelectable = async (props: Record<string, unknown> = {}) => {
    const wrapper = mount(DataTable, {
      props: { items: items.map((i) => ({ ...i })), headers: ['name', 'no'], steps: 10, ...props }
    })
    await nextTick()
    return wrapper
  }
  const names = (wrapper: ReturnType<typeof mount>) =>
    wrapper.findAll('tbody tr').map((tr) => tr.findAll('td')[1]!.text())

  it('sorts a column and toggles the order', async () => {
    const wrapper = await mountSelectable({ sortType: 'desc' })
    const sortButton = wrapper.findAll('.sort-btn')[0]!

    await sortButton.trigger('click')
    expect(names(wrapper)).toEqual(['a', 'b', 'c'])

    await sortButton.trigger('click')
    expect(names(wrapper)).toEqual(['c', 'b', 'a'])
  })

  it('selects and unselects a row', async () => {
    const wrapper = await mountSelectable()
    const rowCheckbox = wrapper.findAll('tbody input[type="checkbox"]')[0]!

    await rowCheckbox.setValue(true)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toHaveLength(1)

    await rowCheckbox.setValue(false)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toHaveLength(0)
  })

  it('selects and unselects all rows', async () => {
    const wrapper = await mountSelectable()
    const allCheckbox = wrapper.find('thead input[type="checkbox"]')

    await allCheckbox.setValue(true)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toHaveLength(3)

    await allCheckbox.setValue(false)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toHaveLength(0)
  })

  it('renders column widths with colgroup', async () => {
    const wrapper = await mountSelectable({ columnWidths: ['100px', '50px'] })

    const cols = wrapper.findAll('colgroup col')
    // the checkbox column (40px) is added first
    expect(cols.map((c) => c.attributes('style'))).toEqual([
      'width: 40px;',
      'width: 100px;',
      'width: 50px;'
    ])
  })

  it('sorts in descending order on the first click when sortType is asc', async () => {
    const wrapper = await mountSelectable({ sortType: 'asc' })

    await wrapper.findAll('.sort-btn')[0]!.trigger('click')

    expect(names(wrapper)).toEqual(['c', 'b', 'a'])
  })

  it('sorts a header that was added after mount', async () => {
    const wrapper = await mountSelectable({ sortType: 'desc', headers: ['name'] })
    await wrapper.setProps({ headers: ['no', 'name'] })

    // "no" has no saved sort order, so it starts from sortType (desc) and sorts ascending
    await wrapper.findAll('.sort-btn')[0]!.trigger('click')

    expect(names(wrapper)).toEqual(['a', 'b', 'c'])
  })

  it('finds boolean values by search', async () => {
    const wrapper = mount(DataTable, {
      props: {
        items: [
          { name: 'x', done: true },
          { name: 'y', done: false }
        ],
        headers: ['name', 'done'],
        steps: 10,
        selectable: false
      }
    })
    await nextTick()

    await wrapper.find('.revuekitz-data-table-textfield-area input').setValue('true')

    expect(wrapper.findAll('tbody tr')).toHaveLength(1)
  })

  it('hides the search field when searchMode is false', async () => {
    const wrapper = await mountSelectable({ searchMode: false })

    expect(wrapper.find('.revuekitz-data-table-textfield-area').exists()).toBe(false)
  })

  it('applies tableWidth', async () => {
    const wrapper = await mountSelectable({ tableWidth: '100%' })

    const table = wrapper.find('table')
    expect(table.attributes('style')).toBe('width: 100%;')
    expect(table.classes()).not.toContain('default-width')
  })
})

describe('DataTable.vue (search, sort and selection across pages)', () => {
  const items = [{ name: 'c' }, { name: 'a' }, { name: 'd' }, { name: 'b' }, { name: 'a' }]
  const mountPaged = async (props: Record<string, unknown> = {}) => {
    const wrapper = mount(DataTable, {
      props: { items, headers: ['name'], steps: 2, selectable: false, ...props }
    })
    await nextTick()
    return wrapper
  }
  const names = (wrapper: ReturnType<typeof mount>) =>
    wrapper.findAll('tbody tr').map((tr) => tr.findAll('td').at(-1)!.text())
  const search = (wrapper: ReturnType<typeof mount>, word: string) =>
    wrapper.find('.revuekitz-data-table-textfield-area input').setValue(word)

  it('shows all rows when paginationMode is false', async () => {
    const wrapper = await mountPaged({ paginationMode: false })

    expect(names(wrapper)).toEqual(['c', 'a', 'd', 'b', 'a'])
  })

  it('finds rows on other pages and returns to the first page', async () => {
    const wrapper = await mountPaged()
    await wrapper.find('#next').trigger('click')
    expect(names(wrapper)).toEqual(['d', 'b'])

    await search(wrapper, 'c')
    await nextTick()
    expect(names(wrapper)).toEqual(['c'])
    expect(wrapper.findAll('.pagination-area li')).toHaveLength(3) // prev + 1 + next

    await search(wrapper, 'none')
    expect(names(wrapper)).toEqual([])
  })

  it('sorts all pages without changing the original items', async () => {
    const wrapper = await mountPaged()

    await wrapper.find('.sort-btn').trigger('click')
    expect(names(wrapper)).toEqual(['a', 'a'])
    await wrapper.find('#next').trigger('click')
    expect(names(wrapper)).toEqual(['b', 'c'])
    expect(items.map((i) => i.name)).toEqual(['c', 'a', 'd', 'b', 'a'])
  })

  it('shows items that are loaded after mount', async () => {
    const wrapper = await mountPaged({ items: [] })
    await wrapper.setProps({ items })

    expect(names(wrapper)).toEqual(['c', 'a'])
    expect(wrapper.findAll('.pagination-area li')).toHaveLength(5) // prev + 3 pages + next
  })

  it('selects only the displayed page and keeps the selection of other pages', async () => {
    const wrapper = await mountPaged({ selectable: true })
    const selectAll = () => wrapper.find('thead input[type="checkbox"]')
    const checked = () =>
      wrapper
        .findAll('tbody input[type="checkbox"]')
        .map((c) => (c.element as HTMLInputElement).checked)

    await selectAll().setValue(true)
    expect(checked()).toEqual([true, true])

    await wrapper.find('#next').trigger('click')
    expect(checked()).toEqual([false, false])
    expect((selectAll().element as HTMLInputElement).checked).toBe(false)

    await selectAll().setValue(true)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual(items.slice(0, 4))
  })
})
