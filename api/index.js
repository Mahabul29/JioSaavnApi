import app from '../dist/index.js'

const handler = (request) => app.fetch(request)

export const GET = handler
export const OPTIONS = handler
