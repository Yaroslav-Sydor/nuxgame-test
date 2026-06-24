// @vitest-environment nuxt
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import type { User } from '~/entities/user'
import { LoginForm } from '~/widgets/login-form'

const { navigateToMock, getUsersMock } = vi.hoisted(() => ({
  navigateToMock: vi.fn(),
  getUsersMock: vi.fn(),
}))

mockNuxtImport('navigateTo', () => navigateToMock)

vi.mock('~/entities/user', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/entities/user')>()
  return { ...actual, getUsers: getUsersMock }
})

const user: User = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'leanne@example.com',
  phone: '1-770-736-8031 x56442',
  website: 'hildegard.org',
  address: { street: 'a', suite: 'b', city: 'c', zipcode: 'd', geo: { lat: '0', lng: '0' } },
  company: { name: 'Co', catchPhrase: 'cp', bs: 'bs' },
}

async function submit(wrapper: Awaited<ReturnType<typeof mountSuspended>>, name: string, phone: string) {
  const inputs = wrapper.findAll('input')
  await inputs[0]!.setValue(name)
  await inputs[1]!.setValue(phone)
  await wrapper.find('form').trigger('submit')
  await flushPromises()
}

describe('LoginForm', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    getUsersMock.mockResolvedValue([user])
  })

  it('shows "Login error" when credentials do not match', async () => {
    const wrapper = await mountSuspended(LoginForm)
    await submit(wrapper, 'Bret', '000')

    expect(wrapper.text()).toContain('Login error')
    expect(navigateToMock).not.toHaveBeenCalled()
  })

  it('redirects to the dashboard on a correct match (phone by digits)', async () => {
    const wrapper = await mountSuspended(LoginForm)
    await submit(wrapper, 'Bret', '1-770-736-8031')

    expect(navigateToMock).toHaveBeenCalledWith('/dashboard')
  })

  it('validates the username field (letters only)', async () => {
    const wrapper = await mountSuspended(LoginForm)
    await submit(wrapper, '', '123')

    expect(wrapper.text()).toContain('Username must contain letters only')
    expect(getUsersMock).not.toHaveBeenCalled()
  })
})
