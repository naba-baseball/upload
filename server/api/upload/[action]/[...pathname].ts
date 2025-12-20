import { blob } from 'hub:blob'

export default defineLazyEventHandler(() => defineEventHandler(async (event) => {
  await requireUserSession(event)
  return await blob.handleMultipartUpload(event)
}))
