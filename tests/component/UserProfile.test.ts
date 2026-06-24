import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '~/features/auth'
import type { User } from '~/entities/user'
import { UserProfile } from '~/widgets/user-profile'

const user: User = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'leanne@example.com',
  phone: '1-770-736-8031',
  website: 'hildegard.org',
  address: { street: 'a', suite: 'b', city: 'Gwenborough', zipcode: '92998', geo: { lat: '0', lng: '0' } },
  company: { name: 'Romaguera', catchPhrase: 'cp', bs: 'bs' },
}

let pinia: ReturnType<typeof createPinia>

describe('UserProfile', () => {
  beforeEach(() => {
    pinia = createPinia()
    setActivePinia(pinia)
    localStorage.clear()
  })

  it('renders the authenticated user details', () => {
    const auth = useAuthStore()
    auth.user = user

    const wrapper = mount(UserProfile, { global: { plugins: [pinia] } })

    expect(wrapper.text()).toContain('Leanne Graham')
    expect(wrapper.text()).toContain('@Bret')
    expect(wrapper.text()).toContain('Gwenborough')
    expect(wrapper.text()).toContain('Romaguera')
  })

  it('renders nothing when not authenticated', () => {
    const wrapper = mount(UserProfile, { global: { plugins: [pinia] } })

    expect(wrapper.find('.user-card').exists()).toBe(false)
  })
})
