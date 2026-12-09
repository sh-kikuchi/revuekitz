import { describe, it, expect } from 'vite-plus/test'
import AccordionMenu from '../../../../components/global/lists/AccordionMenu.vue'
import { mount, shallowMount } from '@vue/test-utils'

describe('AccordionMenu.vue', () => {
  it('renders correctly', async () => {
    const wrapper = shallowMount(AccordionMenu, {
      props: {
        id: 'testId',
        class: 'testClass',
        style: 'testStyle',
        styleReset: false,
        lists: [
          {
            title: 'List 1',
            items: ['aaa', 'bbb', 'ccc']
          },
          {
            title: 'List 2',
            items: ['aaa', 'bbb', 'ccc']
          }
        ]
      }
    })

    // Test to verify correct rendering of the component
    expect(wrapper.find('#testId').exists()).toBe(true)
    expect(wrapper.find('.revuekitz-accordion-menu').exists()).toBe(true)

    // Test to verify the behavior of click events
    const titleDiv = wrapper.find('.revuekitz-accordion-menu div')
    await titleDiv.trigger('click')

    expect(wrapper.vm.block.open).toBe('List 1') // Verify that the open function is working correctly

    // Test to verify the behavior of the transition element
    const ulElement = wrapper.find('.revuekitz-accordion-menu ul')
    // expect(ulElement.isVisible()).toBe(true) // Verify that it is visible in the initial state
    await wrapper.vm.$nextTick()
    expect(ulElement.isVisible()).toBe(true)
  })
})

describe('AccordionMenu (styleReset and transitions)', () => {
  const lists = [{ title: 'List 1', items: ['aaa'] }]

  it('uses only the given class when styleReset is true', () => {
    const wrapper = shallowMount(AccordionMenu, {
      props: { class: 'reset-class', styleReset: true, lists }
    })

    // the root is rendered with v-for, so look for the element itself
    expect(wrapper.find('.reset-class').exists()).toBe(true)
    expect(wrapper.find('.revuekitz-accordion-menu').exists()).toBe(false)
  })

  it('fades the list in on open and out on close', async () => {
    const wrapper = mount(AccordionMenu, {
      props: { lists },
      global: { stubs: { transition: false } }
    })
    const title = wrapper.find('.revuekitz-accordion-menu > div')
    const ul = wrapper.find('ul')

    await title.trigger('click')
    expect(wrapper.vm.block.open).toBe('List 1')
    expect((ul.element as HTMLElement).style.opacity).toBe('1')

    await title.trigger('click')
    expect(wrapper.vm.block.open).toBe('')
    expect((ul.element as HTMLElement).style.opacity).toBe('0')
  })
})
