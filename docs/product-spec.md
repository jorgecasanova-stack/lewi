# Lewi - Product Spec

## Resumen

Lewi es una app editorial hands-free-first. Permite capturar audio en movilidad, guardarlo, transcribirlo, organizarlo y transformarlo en piezas útiles para el equipo editorial.

## Usuarios principales

- Redactores.
- Editores.
- Equipo de vídeo.
- Personas que asisten a eventos, pruebas de coches, presentaciones o ruedas de prensa.

## Casos de uso

### 1. Conduciendo un coche de prueba

El redactor abre Lewi, pulsa **Empezar nota** y empieza a hablar:

> El coche filtra muy bien en autopista, pero la dirección se siente algo artificial.

Lewi guarda el audio, transcribe la nota y permite convertirla después en bullets para una prueba.

### 2. Rueda de prensa

El usuario graba una presentación completa. Lewi guarda:

- Audio original.
- Transcripción bruta.
- Resumen ejecutivo.
- Bullets de datos clave.
- Posibles titulares.
- Citas destacadas.

### 3. Entrevista

Lewi transcribe la conversación y permite generar:

- Preguntas y respuestas.
- Citas destacadas.
- Resumen de la entrevista.
- Artículo final.

## Tipos de salida IA

- Bullets.
- Resumen corto.
- Resumen largo.
- Artículo.
- Guion de vídeo.
- Entrevista Q&A.
- Nota de prensa reescrita.
- Formato personalizado.

## Modelo de organización

Cada nota pertenece a una carpeta. Una carpeta puede representar:

- Evento.
- Marca.
- Modelo.
- Persona entrevistada.
- Tema.
- Fecha.

Cada nota contiene:

- Título.
- Fecha.
- Tipo de nota.
- Carpeta.
- Audio.
- Transcripción bruta.
- Versiones generadas con IA.
- Etiquetas.

## Reglas importantes

- La transcripción bruta nunca debe sobrescribirse.
- Las versiones generadas con IA deben guardarse como versiones separadas.
- El audio original debe conservarse salvo borrado manual.
- La app debe indicar claramente cuándo un texto es generado por IA.
- Para contenido crítico, el usuario debe revisar la transcripción antes de publicar.
