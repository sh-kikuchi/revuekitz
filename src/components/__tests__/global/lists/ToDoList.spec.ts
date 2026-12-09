import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import ToDoList from '../../../../components/global/lists/ToDoList.vue'

const items = () => [
  { title: 'Buy milk', checked: false },
  { title: 'Write tests', checked: true }
]

describe('ToDoList', () => {
  it('renders the items with the default class', () => {
    const wrapper = mount(ToDoList, { props: { id: 'todoId', class: 'my-todo', modelValue: items() } })

    const ul = wrapper.find('ul')
    expect(ul.attributes('id')).toBe('todoId')
    expect(ul.classes()).toEqual(['revuekitz-todo-list', 'my-todo'])
    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.findAll('.strikethrough')).toHaveLength(1)
  })

  it('uses only the given class when styleReset is true', () => {
    const wrapper = mount(ToDoList, { props: { class: 'my-todo', styleReset: true } })

    expect(wrapper.find('ul').classes()).toEqual(['my-todo'])
  })

  it('adds an item on Enter and clears the input', async () => {
    const wrapper = mount(ToDoList, { props: { modelValue: [] } })
    const input = wrapper.find('input[type="text"]')

    await input.setValue('  New task  ')
    await input.trigger('keyup.enter')

    expect(wrapper.findAll('li')).toHaveLength(1)
    expect(wrapper.find('li').text()).toContain('New task')
    expect((input.element as HTMLInputElement).value).toBe('')
    expect(wrapper.emitted('modelValue')?.at(-1)?.[0]).toEqual([{ title: 'New task', checked: false }])
  })

  it('does not add an empty item', async () => {
    const wrapper = mount(ToDoList, { props: { modelValue: [] } })
    const input = wrapper.find('input[type="text"]')

    await input.setValue('   ')
    await input.trigger('keyup.enter')

    expect(wrapper.findAll('li')).toHaveLength(0)
    expect(wrapper.emitted('modelValue')).toBeUndefined()
  })

  it('deletes an item', async () => {
    const wrapper = mount(ToDoList, { props: { modelValue: items() } })

    await wrapper.find('.revuekitz-todo-list-delete-action').trigger('click')

    expect(wrapper.findAll('li')).toHaveLength(1)
    expect(wrapper.find('li').text()).toContain('Write tests')
  })

  it('toggles the checked state', async () => {
    const wrapper = mount(ToDoList, { props: { modelValue: items() } })

    await wrapper.find('li input[type="checkbox"]').setValue(true)

    expect(wrapper.findAll('.strikethrough')).toHaveLength(2)
    expect(wrapper.emitted('modelValue')?.at(-1)?.[0]).toEqual([
      { title: 'Buy milk', checked: true },
      { title: 'Write tests', checked: true }
    ])
  })
})
