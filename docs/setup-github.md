# Cómo subir Lewi a GitHub paso a paso

## 1. Crear el repositorio en GitHub

1. Entra en GitHub.
2. Pulsa **New repository**.
3. Nombre recomendado: `lewi`.
4. Visibilidad: privado al principio.
5. No marques README, porque este paquete ya lo incluye.
6. Pulsa **Create repository**.

## 2. Instalar Git

Comprueba si tienes Git instalado:

```bash
git --version
```

Si no lo tienes, instálalo desde la web oficial de Git.

## 3. Subir este proyecto

Abre Terminal en la carpeta donde hayas descomprimido `lewi` y ejecuta:

```bash
git init
git add .
git commit -m "Initial Lewi app scaffold"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/lewi.git
git push -u origin main
```

Cambia `TU-USUARIO` por tu usuario real de GitHub.

## 4. Instalar la app móvil

Entra en la carpeta de la app:

```bash
cd app/mobile
npm install
npm run start
```

Después, instala **Expo Go** en tu móvil y escanea el QR.

## 5. Variables de entorno necesarias

Crea un archivo `.env` dentro de `app/mobile` con:

```txt
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

En backend/Supabase deberás configurar también:

```txt
OPENAI_API_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

No subas claves privadas a GitHub.
