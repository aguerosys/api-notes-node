const app = require('./src/app')
const config = require('./src/config/config')

app.listen(config.PORT, () => {
  console.log(`🚀 Server is running on port ${config.PORT}`)
  console.log(
    `📍 API available at http://localhost:${config.PORT}${config.API_PREFIX}/notes`
  )
})