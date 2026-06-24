import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createTodo } from '~/entities/todo'
import { TodoCreateForm, useTodosStore } from '~/features/todos'

vi.mock('~/entities/todo', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/entities/todo')>()
  return { ...actual, getTodos: vi.fn().mockResolvedValue([]), createTodo: vi.fn() }
})

vi.stubGlobal('useId', () => 'id')

const mockCreateTodo = vi.mocked(createTodo)

let pinia: ReturnType<typeof createPinia>

function mountForm() {
  return mount(TodoCreateForm, { global: { plugins: [pinia] } })
}

describe('TodoCreateForm', () => {
  beforeEach(() => {
    pinia = createPinia()
    setActivePinia(pinia)
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('shows validation errors for empty fields', async () => {
    const wrapper = mountForm()
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.text()).toContain('Enter a numeric User ID')
    expect(wrapper.text()).toContain('Title is required')
    expect(mockCreateTodo).not.toHaveBeenCalled()
  })

  it('adds a todo and resets the form (success shown via toast)', async () => {
    mockCreateTodo.mockResolvedValue({ userId: 3, id: 201, title: 'Task', completed: false })

    const wrapper = mountForm()
    const store = useTodosStore()

    const inputs = wrapper.findAll('input')
    await inputs[0]!.setValue('3')
    await inputs[1]!.setValue('Task')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(mockCreateTodo).toHaveBeenCalledWith({ userId: 3, title: 'Task' })
    expect(store.items.some(todo => todo.title === 'Task')).toBe(true)
    expect((inputs[0]!.element as HTMLInputElement).value).toBe('')
    expect((inputs[1]!.element as HTMLInputElement).value).toBe('')
  })
})
