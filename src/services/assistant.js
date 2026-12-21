export async function requestAssistant(payload) {
  let response

  try {
    response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('The assistant is unavailable right now. Please try again later.')
  }

  let result

  try {
    result = await response.json()
  } catch {
    throw new Error('The assistant is unavailable right now. Please try again later.')
  }

  if (!response.ok) {
    throw new Error(
      typeof result?.error === 'string'
        ? result.error
        : 'The assistant could not respond right now. Please try again later.',
    )
  }

  if (typeof result?.answer !== 'string' || !result.answer.trim()) {
    throw new Error('The assistant could not respond right now. Please try again later.')
  }

  return result.answer.trim()
}
