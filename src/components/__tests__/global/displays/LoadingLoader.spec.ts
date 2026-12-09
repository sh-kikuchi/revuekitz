import { describe, it, expect, vi, afterEach } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import LoadingLoader from '../../../../components/global/displays/LoadingLoader.vue'

const setReadyState = (state: DocumentReadyState) => {
  Object.defineProperty(document, 'readyState', { value: state, configurable: true })
}

afterEach(() => {
  vi.useRealTimers()
  setReadyState('complete')
})

const mountLoader = (props: Record<string, unknown> = {}) =>
  mount(LoadingLoader, {
    props,
    slots: { default: 'Loading...' },
    global: { stubs: { transition: false } }
  })

describe('LoadingLoader', () => {
  it('is shown and hidden by the show prop', async () => {
    const wrapper = mountLoader({ show: true })
    expect(wrapper.find('.loading').exists()).toBe(true)
    expect(wrapper.text()).toContain('Loading...')

    await wrapper.setProps({ show: false })
    expect(wrapper.find('.loading').exists()).toBe(false)
  })

  it('is shown at once when show becomes true without delay', async () => {
    const wrapper = mountLoader({ show: false })
    expect(wrapper.find('.loading').exists()).toBe(false)

    await wrapper.setProps({ show: true })
    expect(wrapper.find('.loading').exists()).toBe(true)
  })

  it('is hidden at once when the page is already loaded', async () => {
    setReadyState('complete')
    const wrapper = mountLoader()
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.loading').exists()).toBe(false)
  })

  it('waits for the window load event when the page is still loading', async () => {
    setReadyState('loading')
    const wrapper = mountLoader()
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.loading').exists()).toBe(true)

    window.dispatchEvent(new Event('load'))
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.loading').exists()).toBe(false)
  })

  it('removes the load listener when unmounted', () => {
    setReadyState('loading')
    const remove = vi.spyOn(window, 'removeEventListener')
    const wrapper = mountLoader()

    wrapper.unmount()

    expect(remove).toHaveBeenCalledWith('load', expect.any(Function))
    remove.mockRestore()
  })

  it('shows only after the delay', async () => {
    vi.useFakeTimers()
    const wrapper = mountLoader({ show: false, delay: 300 })

    await wrapper.setProps({ show: true })
    await vi.advanceTimersByTimeAsync(299)
    expect(wrapper.find('.loading').exists()).toBe(false)

    await vi.advanceTimersByTimeAsync(1)
    expect(wrapper.find('.loading').exists()).toBe(true)
  })

  it('shows nothing when loading ends within the delay', async () => {
    vi.useFakeTimers()
    const wrapper = mountLoader({ show: false, delay: 300 })

    await wrapper.setProps({ show: true })
    await vi.advanceTimersByTimeAsync(100)
    await wrapper.setProps({ show: false })
    await vi.advanceTimersByTimeAsync(500)

    expect(wrapper.find('.loading').exists()).toBe(false)
  })

  it('starts the delay on mount when it is already loading', async () => {
    vi.useFakeTimers()
    const wrapper = mountLoader({ show: true, delay: 300 })
    expect(wrapper.find('.loading').exists()).toBe(false)

    await vi.advanceTimersByTimeAsync(300)
    expect(wrapper.find('.loading').exists()).toBe(true)
  })

  it('clears the delay timer when unmounted', () => {
    vi.useFakeTimers()
    const wrapper = mountLoader({ show: true, delay: 300 })
    expect(vi.getTimerCount()).toBe(1)

    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
