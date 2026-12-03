
import { spawn } from 'node:child_process'

const servidor = spawn(
  process.execPath,
  ['--env-file=.env.local', 'server/servidor.mjs'],
  { stdio: 'inherit' }
)

const frontend = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', ...process.argv.slice(2)],
  { stdio: 'inherit' }
)

const detener = () => {
  servidor.kill()
  frontend.kill()
}

process.on('SIGINT', detener)
process.on('SIGTERM', detener)

servidor.on('exit', detener)
frontend.on('exit', detener)

servidor.on('error', error => {
  console.error('Error del servidor:', error.message)
  detener()
})

frontend.on('error', error => {
  console.error('Error del frontend:', error.message)
  detener()
})