import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import SelectField from '../../../../components/global/fields/SelectField.vue'

describe('SelectField', () => {
  it('renders the select component with default values', () => {
    const wrapper = mount(SelectField, {
      props: {
        id: 'radio',
        name: 'radio_name',
        items: [
          { text: 'One', value: 'A' },
          { text: 'Two', value: 'B' },
          { text: 'Three', value: 'C' }
        ],
        class: 'test'
      }
    })

    // Check if select element exists
    const selectElement = wrapper.find('select')
    expect(selectElement.exists()).toBe(true)

    // Check if default option is rendered
    const defaultOption = selectElement.find('option')
    expect(defaultOption.text()).toBe('Please select')
    expect(defaultOption.attributes('value')).toBe('')

    // Check if options are rendered correctly
    const options = selectElement.findAll('option')
    expect(options.length).toBe(4) // 3 options + 1 default
    expect(options[1].text()).toBe('One')
    expect(options[1].attributes('value')).toBe('A')
    expect(options[2].text()).toBe('Two')
    expect(options[2].attributes('value')).toBe('B')
    expect(options[3].text()).toBe('Three')
    expect(options[3].attributes('value')).toBe('C')

    // Check if default props are applied correctly
    expect(selectElement.attributes('id')).toBe('radio')
    // expect(selectElement.classes()).toContain('test')
    expect(selectElement.attributes('name')).toBe('radio_name')
  })

  it('emits update:modelValue event on change', async () => {
    const wrapper = mount(SelectField, {
      props: {
        items: [
          { text: 'One', value: 'A' },
          { text: 'Two', value: 'B' },
          { text: 'Three', value: 'C' }
        ]
      }
    })

    // Simulate selection change
    await wrapper.find('select').setValue('B')

    // Check if update:modelValue event is emitted with correct value
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['B'])
  })
})

describe('SelectField (styleReset)', () => {
  it('uses only the given class when styleReset is true', () => {
    const wrapper = mount(SelectField, {
      props: { class: 'reset-class', styleReset: true }
    })

    expect(wrapper.find('.reset-class').exists()).toBe(true)
    expect(wrapper.find('.revuekitz-select-field').exists()).toBe(false)
  })
})

describe('SelectField (readonly)', () => {
  it('keeps the current value and does not emit when readonly', async () => {
    const wrapper = mount(SelectField, { props: { modelValue: 'A', isReadonly: true } })

    const select = wrapper.find('select')
    ;(select.element as HTMLSelectElement).value = 'B'
    await select.trigger('change')

    expect((select.element as HTMLSelectElement).value).toBe('A')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })
})
