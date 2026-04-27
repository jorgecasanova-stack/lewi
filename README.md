# Lewi

Lewi es una app móvil para que el equipo editorial pueda grabar notas de voz, entrevistas, ruedas de prensa o ideas mientras trabaja, transcribirlas, organizarlas en carpetas y convertirlas con IA en formatos editoriales: bullets, artículo, entrevista, guion, resumen o briefing.

## Objetivo del MVP

Crear una primera versión sin wake word permanente. El usuario entra en la app, pulsa **Empezar nota** y, desde ese momento, puede usar la voz para grabar, marcar momentos importantes, guardar la nota y generar versiones editoriales.

## Funcionalidades incluidas en el MVP

- Crear carpetas por evento, coche, marca, entrevistado o fecha.
- Grabar audio desde el móvil.
- Guardar el audio original.
- Transcribir el audio.
- Guardar transcripción bruta.
- Generar resumen en bullets con IA.
- Generar artículo con IA.
- Generar formato personalizado con IA.
- Buscar notas guardadas.
- Exportar o copiar el texto generado.

## Stack propuesto

- Mobile: React Native + Expo.
- Backend: Supabase Edge Functions.
- Base de datos: Supabase Postgres.
- Storage: Supabase Storage para audios.
- IA: API de OpenAI para transcripción y generación de textos.

## Estructura del repositorio

```txt
lewi/
  app/mobile/              App móvil Expo
  backend/functions/       Funciones serverless
  backend/supabase/        Esquema SQL inicial
  docs/                    Documentación de producto y roadmap
```

## Primeros pasos

Ver `docs/setup-github.md` para subir el proyecto a GitHub.
Ver `docs/product-spec.md` para la definición funcional.
Ver `docs/roadmap.md` para fases de desarrollo.
