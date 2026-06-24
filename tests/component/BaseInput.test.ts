import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { BaseInput } from '~/shared/ui'

vi.stubGlobal('useId', () => 'test-id')

describe('BaseInput', () => {
  it('applies the sanitize filter and emits the cleaned value', async () => {
    const wrapper = mount(BaseInput, {
      props: {
        'modelValue': '',
        'sanitize': (value: string) => value.replace(/[^a-z]/gi, ''),
        'onUpdate:modelValue': (value: string) => wrapper.setProps({ modelValue: value }),
      },
    })

    const input = wrapper.get('input')
    await input.setValue('a1b2c3')

    expect((input.element as HTMLInputElement).value).toBe('abc')
    expect(wrapper.props('modelValue')).toBe('abc')
  })

  it('shows an error message and marks the field invalid', () => {
    const wrapper = mount(BaseInput, {
      props: { modelValue: '', error: 'Required' },
    })

    expect(wrapper.text()).toContain('Required')
    expect(wrapper.get('input').attributes('aria-invalid')).toBe('true')
  })
})
