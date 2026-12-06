
import { createServer } from 'node:http'

const claveAPI = process.env.GEMINI_API_KEY
const modelo = process.env.GEMINI_MODELO

const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`


const prompt = `
Eres el asistente virtual del portafolio profesional
de Juan Guillermo Sanchez, estudiante de Tecnología
en Sistemas de Información de la Institución
Universitaria Antonio José Camacho.

El portafolio contiene:

- Presentación y biografía.
- Proyectos.
- Stack tecnológico y estudios.
- Propuesta de valor.
- Contacto.

Juan Guillermo tiene conocimientos en Java, PHP,
C#, JavaScript, React, HTML, CSS, Git y SQL.

Cuenta con experiencia como aprendiz de desarrollo
de software en Positivo S+, vendedor en
Postres María José y auxiliar de ventas en
Payless ShoeSource.

Actualmente cursa el séptimo semestre de Tecnología
en Sistemas de Información y cuenta con formación
técnica en instalaciones eléctricas residenciales.

Se caracteriza por su responsabilidad, empatía,
buena comunicación y trabajo en equipo.

Su objetivo profesional es fortalecer su pensamiento
lógico y continuar creciendo como desarrollador
de software.

Responde en español, de manera amable,
profesional, clara y breve.

Responde preguntas relacionadas con el portafolio.
No inventes información sobre Juan Guillermo.
Si desconoces algo, indícalo y recomienda
utilizar el formulario de contacto.
`


if (!claveAPI || !modelo) {
  console.error('Revisa el archivo .env.local')
  process.exit(1)
}

const servidor = createServer(async (req, res) => {

  const responder = (estado, datos) => {
    res.writeHead(estado, {
      'Content-Type': 'application/json; charset=utf-8'
    })

    res.end(JSON.stringify(datos))
  }

  if (req.method !== 'POST' || req.url !== '/api/chat') {
    return responder(404, {
      error: 'Ruta no encontrada'
    })
  }

  try {
    let cuerpo = ''

    for await (const fragmento of req) {
      cuerpo += fragmento

      if (cuerpo.length > 20000) {
        return responder(413, {
          error: 'Solicitud demasiado larga'
        })
      }
    }

    const { mensajes } = JSON.parse(cuerpo)

    if (!Array.isArray(mensajes) || mensajes.length === 0) {
      return responder(400, {
        error: 'Debes escribir un mensaje'
      })
    }

    const historial = mensajes
      .filter(m =>
        typeof m.contenido === 'string' &&
        ['usuario', 'asistente'].includes(m.rol)
      )
      .slice(-6)
      .map(m => ({
        role: m.rol === 'usuario' ? 'user' : 'model',
        parts: [{
          text: m.contenido.slice(0, 1500)
        }]
      }))

    if (historial[0]?.role === 'model') {
      historial.shift()
    }

    if (
      historial.length === 0 ||
      historial[historial.length - 1].role !== 'user'
    ) {
      return responder(400, {
        error: 'Conversación no válida'
      })
    }

    const respuesta = await fetch(url, {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': claveAPI
      },

      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: prompt }]
        },

        contents: historial,

        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 512,
          thinkingConfig: {
            thinkingLevel: 'minimal'
          }
        }
      }),

      signal: AbortSignal.timeout(30000)
    })

    const datos = await respuesta.json()

    if (!respuesta.ok) {
      console.error('Error Gemini:', respuesta.status, datos.error?.message)

      return responder(respuesta.status === 429 ? 429 : 502, {
        error: respuesta.status === 429
          ? 'Se alcanzó el límite de solicitudes.'
          : 'No fue posible conectar con Gemini.'
      })
    }

    const texto = datos.candidates?.[0]?.content?.parts
      ?.filter(parte => !parte.thought)
      .map(parte => parte.text || '')
      .join('')
      .trim()

    if (!texto) {
      return responder(502, {
        error: 'Gemini no generó una respuesta.'
      })
    }

    console.log('Tokens utilizados:', datos.usageMetadata)

    responder(200, {
      respuesta: texto
    })

  } catch (error) {

    console.error('Error:', error.message)

    responder(500, {
      error: 'Error al procesar la solicitud.'
    })
  }
})

servidor.listen(3001, '127.0.0.1', () => {
  console.log('Servidor IA funcionando en el puerto 3001')
})