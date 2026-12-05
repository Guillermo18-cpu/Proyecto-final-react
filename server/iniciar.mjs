import { spawn } from 'node:child_process'

// --env-file-if-exists: si no hay .env.local el servidor arranca igual
// y él mismo avisa que faltan las claves (no rompe el arranque)
const servidor = spawn(
  process.execPath,
  ['--env-file-if-exists=.env.local', 'server/servidor.mjs'],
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

// Si se cae el servidor del chat, la página sigue funcionando;
// solo el chat queda sin respuestas
servidor.on('exit', codigo => {
  if (codigo !== 0 && codigo !== null) {
    console.warn(
      'El servidor del chat no está disponible. La página sigue funcionando, pero el chat no responderá. Revisa el archivo .env.local'
    )
  }
})

// Si se cierra la página (Vite), se apaga todo
frontend.on('exit', detener)

servidor.on('error', error => {
  console.error('Error del servidor:', error.message)
})

frontend.on('error', error => {
  console.error('Error del frontend:', error.message)
  detener()
})
