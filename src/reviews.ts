import './images'

const studios = document.querySelectorAll<HTMLInputElement>('[name="studio"]')

function readLocation() {
  const branch = Array.from(studios).find(input => '#' + input.value === location.hash)
  if (branch) branch.checked = true
}

readLocation()
window.addEventListener('hashchange', readLocation)
for (const studio of studios) {
  studio.addEventListener('change', () => {
    if (studio.checked) history.replaceState(null, '', '#' + studio.value)
  })
}

const openDraft = document.querySelector<HTMLButtonElement>('.draft-open')!
const draft = document.querySelector<HTMLDialogElement>('#draft')!
const field = draft.querySelector('textarea')!
const copy = draft.querySelector<HTMLButtonElement>('.copy')!
const status = draft.querySelector<HTMLElement>('.copy-status')!
const notice = document.querySelector<HTMLElement>('.notice')!

openDraft.hidden = false
openDraft.addEventListener('click', () => {
  status.textContent = ''
  copy.disabled = field.value.trim().length === 0
  draft.showModal()
})
draft.querySelector('.close')!.addEventListener('click', () => draft.close())
draft.addEventListener('click', event => {
  if (event.target === draft) draft.close()
})
draft.addEventListener('close', () => {
  openDraft.querySelector('span')!.textContent = field.value.trim() ? 'Изменить черновик' : 'Написать черновик'
})

field.addEventListener('input', () => {
  notice.textContent = ''
  status.textContent = ''
  copy.disabled = field.value.trim().length === 0
})

copy.addEventListener('click', async () => {
  const text = field.value.trim()
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    if (text !== field.value.trim()) return
    draft.close()
    notice.textContent = 'Текст скопирован'
  } catch {
    field.focus()
    field.select()
    status.textContent = 'Не удалось скопировать автоматически. Скопируйте выделенный текст через меню устройства.'
  }
})

export {}
