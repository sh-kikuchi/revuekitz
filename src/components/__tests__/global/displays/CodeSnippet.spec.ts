import { describe, it, expect, vi, afterEach } from 'vite-plus/test'
import { mount } from '@vue/test-utils'
import CodeSnippet from '../../../../components/global/displays/CodeSnippet.vue'

const mockClipboard = (writeText: (text: string) => Promise<void>) => {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
}

afterEach(() => {
  vi.useRealTimers()
})

describe('CodeSnippet', () => {
  it('renders the code, the language and the default classes', () => {
    const wrapper = mount(CodeSnippet, {
      props: { id: 'snippetId', class: 'my-snippet', code: 'npm install', lang: 'bash' }
    })

    expect(wrapper.attributes('id')).toBe('snippetId')
    expect(wrapper.classes()).toEqual(['revuekitz-code-snippet', 'my-snippet'])
    expect(wrapper.find('code').text()).toBe('npm install')
    expect(wrapper.find('.revuekitz-code-snippet-lang').text()).toBe('bash')
  })

  it('adds the wrap class', () => {
    const wrapper = mount(CodeSnippet, { props: { code: 'x', wrap: true } })

    expect(wrapper.classes()).toContain('revuekitz-code-snippet-wrap')
  })

  it('uses only the given class (and wrap) when styleReset is true', () => {
    const plain = mount(CodeSnippet, { props: { code: 'x', class: 'my-snippet', styleReset: true } })
    expect(plain.classes()).toEqual(['my-snippet'])

    const wrapped = mount(CodeSnippet, {
      props: { code: 'x', class: 'my-snippet', styleReset: true, wrap: true }
    })
    expect(wrapped.classes()).toEqual(['my-snippet', 'revuekitz-code-snippet-wrap'])
  })

  it('applies headerStyle and bodyStyle', () => {
    const wrapper = mount(CodeSnippet, {
      props: { code: 'x', headerStyle: { color: 'red' }, bodyStyle: 'color: blue;' }
    })

    expect(wrapper.find('.revuekitz-code-snippet-header').attributes('style')).toBe('color: red;')
    expect(wrapper.find('.revuekitz-code-snippet-body').attributes('style')).toBe('color: blue;')
  })

  it('copies the code, emits copied and shows the check mark for 1.5 seconds', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn(() => Promise.resolve())
    mockClipboard(writeText)
    const wrapper = mount(CodeSnippet, { props: { code: 'npm install' } })
    const button = wrapper.find('button')

    await button.trigger('click')
    await vi.waitFor(() => expect(wrapper.emitted('copied')).toBeTruthy())

    expect(writeText).toHaveBeenCalledWith('npm install')
    expect(wrapper.emitted('copied')?.[0]).toEqual(['npm install'])
    expect(button.attributes('aria-label')).toBe('Copied')

    await vi.advanceTimersByTimeAsync(1500)
    expect(button.attributes('aria-label')).toBe('Copy')
  })

  it('emits error when copying fails', async () => {
    const error = new Error('denied')
    mockClipboard(() => Promise.reject(error))
    const wrapper = mount(CodeSnippet, { props: { code: 'x' } })

    await wrapper.find('button').trigger('click')
    await vi.waitFor(() => expect(wrapper.emitted('error')).toBeTruthy())

    expect(wrapper.emitted('error')?.[0]).toEqual([error])
    expect(wrapper.find('button').attributes('aria-label')).toBe('Copy')
  })

  it('clears the timer when unmounted', async () => {
    vi.useFakeTimers()
    mockClipboard(() => Promise.resolve())
    const wrapper = mount(CodeSnippet, { props: { code: 'x' } })

    await wrapper.find('button').trigger('click')
    await vi.waitFor(() => expect(wrapper.emitted('copied')).toBeTruthy())
    expect(vi.getTimerCount()).toBe(1)

    wrapper.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
