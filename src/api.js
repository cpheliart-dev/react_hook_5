const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

export async function saveTask(task) {
  await delay(1000)
  if (task.text.toLowerCase().includes('ошибка')) {
    throw new Error('Сервер не смог сохранить задачу')
  }
  return task
}

export async function deleteTask(id) {
  await delay(1000)
  return id
}

export async function fetchTip() {
  await delay(1500)
  return 'Разбивайте большую задачу на маленькие шаги'
}
