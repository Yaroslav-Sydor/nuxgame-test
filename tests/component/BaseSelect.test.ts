import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { BaseSelect } from '~/shared/ui'

vi.stubGlobal('useId', () => 'test-id')

describe('BaseSelect', () => {
  const options = [
    { label: 'All', value: 'all' },
    { label: 'Done', value: 'completed' },
  ]

  it('renders all options', () => {
    const wrapper = mount(BaseSelect, { props: { modelValue: 'all', options } })

    expect(wrapper.findAll('option')).toHaveLength(2)
  })

  it('emits the selected value on change', async () => {
    const wrapper = mount(BaseSelect, { props: { modelValue: 'all', options } })

    await wrapper.get('select').setValue('completed')

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['completed'])
  })
})
