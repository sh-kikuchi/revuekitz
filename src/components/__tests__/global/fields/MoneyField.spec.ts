import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import MoneyField from '../../../../components/global/fields/MoneyField.vue'

describe('MoneyField', () => {
  it('renders correctly with default props', () => {
    const wrapper = mount(MoneyField)
    expect(wrapper.exists()).toBe(true)
    // You can add tests to verify that the component renders correctly with default props
  })

  it('formats the money value correctly', async () => {
    const wrapper = mount(MoneyField, {
      props: {
        modelValue: 1000
      }
    })
    await wrapper.vm.$nextTick() // Wait for the rendering to complete

    const input = wrapper.find('input')
    expect(input.element.value).toBe('1,000') // Verify that the money value is formatted correctly
  })

  it('emits update:modelValue event when value changes', async () => {
    const wrapper = mount(MoneyField)
    const input = wrapper.find('input')
    await input.setValue('2000') // Change the value of the input

    expect(wrapper.emitted('update:modelValue')).toBeTruthy() // Check that the update:modelValue event was emitted
    expect(wrapper.emitted('update:modelValue')?.at(0)?.at(0)).toBe('2,000') // Verify that the emitted value is correct
  })

  // Additional test cases can be added here
})

describe('MoneyField (more cases)', () => {
  const change = async (wrapper: ReturnType<typeof mount>, value: string) => {
    const input = wrapper.find('input')
    ;(input.element as HTMLInputElement).value = value
    await input.trigger('change')
  }

  it('uses only the given class when styleReset is true', () => {
    const wrapper = mount(MoneyField, { props: { class: 'reset-class', styleReset: true } })

    expect(wrapper.find('input').classes()).toEqual(['reset-class'])
  })

  it('shows an error and clears the value when it is below min', async () => {
    const wrapper = mount(MoneyField, { props: { min: 100 } })

    await change(wrapper, '50')

    expect(wrapper.find('.error-message').text()).toBe('Value should be greater than or equal to 100')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
  })

  it('shows an error and clears the value when it is above max', async () => {
    const wrapper = mount(MoneyField, { props: { max: 100 } })

    await change(wrapper, '1,000')

    expect(wrapper.find('.error-message').text()).toBe('Value should be less than or equal to 100')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
  })

  it('emits an empty value for text that is not a number', async () => {
    const wrapper = mount(MoneyField)

    await change(wrapper, 'abc')

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
    expect(wrapper.find('.error-message').exists()).toBe(false)
  })
})
