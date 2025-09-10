export default defineEventHandler(async (event) => {
  await requireUserSession(event)
  const historyKV = hubKV('history')

  if (event.method === 'POST') {
    const { name, size } = await readBody(event)
    if (!name || !size) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing name or size',
      })
    }
    const lastUpload = {
      name,
      size,
      createdAt: new Date().toISOString(),
    }
    await historyKV.set('last-upload', lastUpload)
    return lastUpload
  }

  if (event.method === 'GET') {
    const lastUpload = await historyKV.get('last-upload')
    return lastUpload
  }

  throw createError({
    statusCode: 405,
    statusMessage: 'Method not allowed',
  })
})
