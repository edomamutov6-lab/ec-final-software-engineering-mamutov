import { majors } from '../data/admission.js'

const STORAGE_KEY = 'ec-apply-draft'
export const grades = ['9 класс', '11 класс', 'Другое']
export const emptyDraft = { name: '', phone: '', grade: grades[1], major: majors[0], message: '', agree: false }

export function readDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!draft || typeof draft !== 'object') return emptyDraft

    return {
      ...emptyDraft,
      name: typeof draft.name === 'string' ? draft.name : '',
      phone: typeof draft.phone === 'string' ? draft.phone : '',
      message: typeof draft.message === 'string' ? draft.message : '',
      grade: grades.includes(draft.grade) ? draft.grade : emptyDraft.grade,
      major: majors.includes(draft.major) ? draft.major : emptyDraft.major,
    }
  } catch {
    return emptyDraft
  }
}

export function saveDraft({ name, phone, grade, major, message }) {
  try {
    if (!name && !phone && !message && grade === emptyDraft.grade && major === emptyDraft.major) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, phone, grade, major, message }))
  } catch {
    // Черновик необязателен для заполнения формы, например, если браузер блокирует хранилище.
  }
}
