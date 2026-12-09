import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import MultiLineField from '../../../../components/global/fields/MultiLineField.vue'

describe('MultiLineField', () => {
  it('renders correctly with default props', () => {
    const wrapper = mount(MultiLineField)

    // Check if the MultiLineField element exists
    expect(wrapper.find('textarea').exists()).toBe(true)

    // Check default props
    expect(wrapper.props('id')).toBe('')
    expect(wrapper.props('class')).toBe('')
    expect(wrapper.props('name')).toBe('')
    expect(wrapper.props('isDisabled')).toBe(false)
    expect(wrapper.props('isReadonly')).toBe(false)
    expect(wrapper.props('placeholder')).toBe('')
    expect(wrapper.props('maxlength')).toBe(null)
    expect(wrapper.props('minlength')).toBe(0)
    expect(wrapper.props('rows')).toBe(5)
    expect(wrapper.props('cols')).toBe(30)
    expect(wrapper.props('text')).toBe('')
  })

  it('emits input event with updated value', async () => {
    const wrapper = mount(MultiLineField)

    // Simulate user input
    await wrapper.find('textarea').setValue('Updated value')

    // Check if the emitted event is correct
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    const emittedEvent = wrapper.emitted('update:modelValue')
    expect(emittedEvent).toBeTruthy()
    if (emittedEvent) {
      expect(emittedEvent[0]).toEqual(['Updated value'])
    }
  })

  it('renders correctly when disabled or readonly', async () => {
    const wrapper = mount(MultiLineField, {
      props: {
        isDisabled: true,
        isReadonly: true
      }
    })

    expect(wrapper.find('textarea[readonly]').exists()).toBe(true)
    expect(wrapper.find('textarea[disabled]').exists()).toBe(true)
  })

  it('passes extra attributes to the textarea, not the wrapper', () => {
    const wrapper = mount(MultiLineField, {
      attrs: { 'aria-label': 'Memo', 'data-test': 'memo' }
    })

    const textarea = wrapper.find('textarea')
    expect(textarea.attributes('aria-label')).toBe('Memo')
    expect(textarea.attributes('data-test')).toBe('memo')
    expect(wrapper.attributes('aria-label')).toBeUndefined()
  })

  // Add more test cases as needed
})

describe('MultiLineField (styleReset)', () => {
  it('uses only the given class when styleReset is true', () => {
    const wrapper = mount(MultiLineField, {
      props: { class: 'reset-class', styleReset: true }
    })

    expect(wrapper.find('.reset-class').exists()).toBe(true)
    expect(wrapper.find('.revuekitz-multi-line-field').exists()).toBe(false)
  })
})

describe('MultiLineField (resize and counter)', () => {
  it('applies the resize style', () => {
    const wrapper = mount(MultiLineField, { props: { resize: 'none' } })

    expect(wrapper.find('textarea').attributes('style')).toContain('resize: none')
  })

  it('marks the counter as under the limit', () => {
    const wrapper = mount(MultiLineField, {
      props: { modelValue: 'ab', minlength: 5, maxlength: 10 }
    })

    const counter = wrapper.find('.revuekitz-multi-line-field-counter')
    expect(counter.text()).toBe('2 / 10')
    expect(counter.classes()).toContain('is-under-limit')
    expect(counter.classes()).not.toContain('is-over-limit')
  })

  it('marks the counter as over the limit', () => {
    const wrapper = mount(MultiLineField, {
      props: { modelValue: 'abcde', maxlength: 5 }
    })

    const counter = wrapper.find('.revuekitz-multi-line-field-counter')
    expect(counter.classes()).toContain('is-over-limit')
    expect(counter.classes()).not.toContain('is-under-limit')
  })
})
