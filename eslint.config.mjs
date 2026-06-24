if (typeof Object.groupBy !== 'function') {
  Object.defineProperty(Object, 'groupBy', {
    value(items, keyFn) {
      const result = Object.create(null)
      let index = 0

      for (const item of items) {
        const key = keyFn(item, index++);
        (result[key] ??= []).push(item)
      }

      return result
    },
    writable: true,
    configurable: true,
  })
}

const withNuxt = (await import('./.nuxt/eslint.config.mjs')).default

export default withNuxt({
  rules: {
    'vue/component-name-in-template-casing': ['error', 'PascalCase'],
    'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
    'vue/define-macros-order': ['error', {
      order: ['defineOptions', 'defineProps', 'defineEmits', 'defineSlots'],
    }],
    '@typescript-eslint/no-explicit-any': 'error',
  },
})
