import { describe, it, expect } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import CheckBoxField from '../../../../components/global/fields/CheckBoxField.vue'

describe('CheckBoxField', () => {
  it('should render correctly with default props', () => {
    const wrapper = mount(CheckBoxField, {
      props: {
        item: 'Test Item'
      }
    })

    const input = wrapper.find('input[type="checkbox"]')
    const label = wrapper.find('label')

    // 正しくレンダリングされているか確認
    expect(input.exists()).toBe(true)
    expect(label.text()).toBe('')
  })

  it('should apply class and style correctly', () => {
    const wrapper = mount(CheckBoxField, {
      props: {
        item: 'Test Item',
        class: 'test-class',
        style: 'color: red;'
      }
    })

    const input = wrapper.find('input[type="checkbox"]')

    // クラスとスタイルが適用されているか確認
    expect(input.classes()).toContain('test-class')
    expect(input.attributes('style')).toBe('color: red;')
  })

  it('should be disabled or readonly based on props', () => {
    const wrapper = mount(CheckBoxField, {
      props: {
        item: 'Test Item',
        isDisabled: true,
        isReadonly: true
      }
    })

    const input = wrapper.find('input[type="checkbox"]')

    // disabledとreadonlyが正しく適用されているか確認
    expect(input.attributes('disabled')).toBeDefined()
    expect(input.attributes('readonly')).toBeDefined()
  })
})

describe('CheckBoxField (styleReset and events)', () => {
  it('uses only the given class when styleReset is true', () => {
    const wrapper = mount(CheckBoxField, { props: { class: 'reset-class', styleReset: true } })

    const input = wrapper.find('input')
    expect(input.classes()).toEqual(['reset-class'])
  })

  it('emits the item and checked state on input', async () => {
    const wrapper = mount(CheckBoxField, { props: { item: 'apple' } })

    const input = wrapper.find('input')
    ;(input.element as HTMLInputElement).checked = true
    await input.trigger('input')

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['apple'])
    expect(wrapper.emitted('update:checked')?.at(-1)).toEqual([true])
  })

  it("emits '' when checked without an item", async () => {
    const wrapper = mount(CheckBoxField)

    const input = wrapper.find('input')
    ;(input.element as HTMLInputElement).checked = true
    await input.trigger('input')

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
  })

  it("emits '' when unchecked", async () => {
    const wrapper = mount(CheckBoxField, { props: { item: 'apple', checked: true } })

    const input = wrapper.find('input')
    ;(input.element as HTMLInputElement).checked = false
    await input.trigger('input')

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
    expect(wrapper.emitted('update:checked')?.at(-1)).toEqual([false])
  })

  it('emits the item on mount when checked', () => {
    const wrapper = mount(CheckBoxField, { props: { item: 'apple', checked: true } })

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['apple'])
  })

  it("emits '' on mount when checked without an item", () => {
    const wrapper = mount(CheckBoxField, { props: { checked: true } })

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
  })

  it('follows the checked prop', async () => {
    const wrapper = mount(CheckBoxField, { props: { checked: false } })

    await wrapper.setProps({ checked: true })

    expect((wrapper.find('input').element as HTMLInputElement).checked).toBe(true)
  })
})

describe('CheckBoxField (v-model)', () => {
  it('updates the checked state on change', async () => {
    const wrapper = mount(CheckBoxField)

    await wrapper.find('input').setValue(true)

    expect((wrapper.find('input').element as HTMLInputElement).checked).toBe(true)
  })
})
