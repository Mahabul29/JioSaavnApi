import app from '../../dist/index.js'

export default (request) => app.fetch(request)

export const config = {
  path: ['/api', '/api/*', '/health', '/docs', '/swagger'],
  region: 'sin'
}
