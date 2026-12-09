import { useEffect, useState } from 'react'
import { CATEGORIES, CATEGORY_LABELS_FA } from '@failure-ir/shared'
import { getCategories } from './api/categories.js'

const fallbackCategories = CATEGORIES.map((key) => ({ key, label: CATEGORY_LABELS_FA[key] || key }))

export function useCategories() {
  const [categories, setCategories] = useState(fallbackCategories)

  useEffect(() => {
    let isCurrent = true
    getCategories()
      .then((items) => {
        if (isCurrent && Array.isArray(items) && items.length) setCategories(items)
      })
      .catch(() => {
        // The built-in list remains available while the API is offline.
      })

    return () => { isCurrent = false }
  }, [])

  return categories
}
