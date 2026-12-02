# Hoja de vida — Desarrollador de Software

Hoja de vida web con estilo de editor de código, publicada con GitHub Pages y con un panel para editarla.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La hoja de vida pública (botón para descargar en PDF) |
| `admin.html` | Panel para editar la información con vista previa en vivo |
| `data.json` | Toda tu información (lo que edita el panel) |
| `cv.js` / `styles.css` | Lógica y diseño |

## Editar la información

1. Abre `https://<tu-usuario>.github.io/hoja-de-vida/admin.html` e inicia sesión.
2. Cambia lo que quieras. Los cambios se guardan como borrador en tu navegador.
3. Pulsa **🚀 Publicar**. En 1 o 2 minutos el sitio público se actualiza.

### Configurar el acceso (solo la primera vez)

La primera vez que abres el panel te pide crear un **usuario y contraseña** y pegar un token de GitHub:

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
2. *Repository access*: **Only select repositories** → `hoja-de-vida`
3. *Permissions* → **Contents: Read and write**
4. Genera el token y pégalo en el panel.

### ¿Cómo funciona el login?

GitHub Pages no tiene servidor, así que el panel guarda tu token **cifrado** (AES-256-GCM, con una clave derivada de tu usuario y contraseña con PBKDF2 de 600.000 iteraciones) en `auth.json`. Sin tu contraseña no se puede descifrar, así que nadie más puede publicar cambios. Usa una contraseña larga y única.

- **⚙** en el panel: cambia el usuario, la contraseña o el token.
- **¿Olvidaste la contraseña?** Borra `auth.json` del repositorio desde GitHub y vuelve a configurar el acceso.

## Probar en tu computador

```bash
python -m http.server 8000
```

Luego abre http://localhost:8000 (el sitio) o http://localhost:8000/admin.html (el panel).
