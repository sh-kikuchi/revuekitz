import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import ColorField from '../../../../components/global/fields/ColorField.vue'

describe('ColorField', () => {
  it('emits update:modelValue event on color selection', async () => {
    const wrapper = mount(ColorField)

    // Simulate color input change
    await wrapper.find('input[type="color"]').setValue('#ff0000')

    // Check if update:modelValue event is emitted with correct value
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')?.at(0)?.at(0)).toBe('#ff0000')
  })
})

describe('ColorField (styleReset)', () => {
  it('uses only the given class when styleReset is true', () => {
    const wrapper = mount(ColorField, {
      props: { class: 'reset-class', styleReset: true }
    })

    expect(wrapper.find('.reset-class').exists()).toBe(true)
    expect(wrapper.find('.revuekitz-color-field').exists()).toBe(false)
  })
})
