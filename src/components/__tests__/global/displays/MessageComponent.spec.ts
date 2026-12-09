import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vite-plus/test'
import CustomMessage from '../../../../components/global/displays/CustomMessage.vue'

describe('CustomMessage', () => {
  it('renders message text', () => {
    const wrapper = mount(CustomMessage, {
      props: {
        message: 'Hello World'
      }
    })
    expect(wrapper.text()).toContain('Hello World')
  })

  it('applies mode class', () => {
    const wrapper = mount(CustomMessage, {
      props: {
        message: 'Info Message',
        mode: 'info'
      }
    })
    expect(wrapper.classes()).toContain('info')
  })

  it('auto-hides after duration', async () => {
    vi.useFakeTimers()
    const wrapper = mount(CustomMessage, {
      props: {
        message: 'This will disappear',
        duration: 1000
      }
    })

    // 初期状態は表示中
    expect(wrapper.classes()).not.toContain('fade-out')

    // タイマー進める
    vi.advanceTimersByTime(1000)

    // 再レンダー反映
    await wrapper.vm.$nextTick()

    expect(wrapper.classes()).toContain('fade-out')
    vi.useRealTimers()
  })
})

describe('CustomMessage (cleanup)', () => {
  it('clears the timer when unmounted', () => {
    vi.useFakeTimers()
    const wrapper = mount(CustomMessage, { props: { message: 'bye', duration: 1000 } })

    expect(vi.getTimerCount()).toBe(1)
    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
    vi.useRealTimers()
  })
})
