import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { TodoItem } from '~/entities/todo'
import type { Todo } from '~/entities/todo'

vi.stubGlobal('useId', () => 'test-id')

const todo: Todo = { id: 1, userId: 2, title: 'Test todo', completed: false, isFavorite: false }

function mountItem(props: Partial<{ todo: Todo, pending: boolean }> = {}) {
  return mount(TodoItem, {
    props: { todo, ...props },
    global: { stubs: { teleport: true } },
  })
}

describe('TodoItem', () => {
  it('renders the title and meta', () => {
    const wrapper = mountItem()

    expect(wrapper.text()).toContain('Test todo')
    expect(wrapper.text()).toContain('User #2')
  })

  it('emits toggleFavorite with the todo id on click', async () => {
    const wrapper = mountItem()

    await wrapper.get('.todo-item__fav').trigger('click')

    expect(wrapper.emitted('toggleFavorite')).toEqual([[1]])
  })

  it('emits toggleComplete when the status dot is clicked', async () => {
    const wrapper = mountItem()

    await wrapper.get('.todo-item__status').trigger('click')

    expect(wrapper.emitted('toggleComplete')).toEqual([[1]])
  })

  it('opens the confirm modal and emits remove only after confirming', async () => {
    const wrapper = mountItem()

    await wrapper.get('.todo-item__delete').trigger('click')
    expect(wrapper.emitted('remove')).toBeUndefined()

    await wrapper.get('.base-modal .base-button--primary').trigger('click')

    expect(wrapper.emitted('remove')).toEqual([[1]])
  })

  it('edits the title via modal and emits update', async () => {
    const wrapper = mountItem()

    await wrapper.get('.todo-item__edit-btn').trigger('click')
    await wrapper.get('.base-modal .base-input__field').setValue('Updated title')
    await wrapper.get('.base-modal .base-button--primary').trigger('click')

    expect(wrapper.emitted('update')).toEqual([[{ id: 1, title: 'Updated title' }]])
  })

  it('does not emit update for an empty title', async () => {
    const wrapper = mountItem()

    await wrapper.get('.todo-item__edit-btn').trigger('click')
    await wrapper.get('.base-modal .base-input__field').setValue('   ')
    await wrapper.get('.base-modal .base-button--primary').trigger('click')

    expect(wrapper.emitted('update')).toBeUndefined()
  })

  it('disables actions and shows a spinner while pending', () => {
    const wrapper = mountItem({ pending: true })

    expect(wrapper.find('.base-spinner').exists()).toBe(true)
    expect(wrapper.get('.todo-item__delete').attributes('disabled')).toBeDefined()
    expect(wrapper.get('.todo-item__edit-btn').attributes('disabled')).toBeDefined()
  })
})
