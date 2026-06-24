export type RequestBody = Record<string, unknown>

export interface HttpClient {
  get: <T>(url: string) => Promise<T>
  post: <T>(url: string, body: RequestBody) => Promise<T>
  patch: <T>(url: string, body: RequestBody) => Promise<T>
  delete: (url: string) => Promise<void>
}

export function useHttp(): HttpClient {
  const { public: { apiBase } } = useRuntimeConfig()

  return {
    get: <T>(url: string) => $fetch<T>(url, { baseURL: apiBase }),
    post: <T>(url: string, body: RequestBody) =>
      $fetch<T>(url, { baseURL: apiBase, method: 'POST', body }),
    patch: <T>(url: string, body: RequestBody) =>
      $fetch<T>(url, { baseURL: apiBase, method: 'PATCH', body }),
    delete: async (url: string) => {
      await $fetch(url, { baseURL: apiBase, method: 'DELETE' })
    },
  }
}
