# Hoja de vida — Desarrollador de Software

Hoja de vida web con estilo de editor de código, publicada con GitHub Pages y con un panel para editarla.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La hoja de vida pública (botón para descargar en PDF) |
| `admin.html` | Panel para editar la información con vista previa en vivo |
| `data.json` | Toda tu información (lo que edita el panel) |
| `cv.js` / `styles.css` | Lógica y diseño |

## Editar la información

1. Abre `https://<tu-usuario>.github.io/hoja-de-vida/admin.html`
2. Cambia lo que quieras. Los cambios se guardan como borrador en tu navegador.
3. Pulsa **🚀 Publicar en GitHub** y pega tu token (ver abajo).
4. En 1 o 2 minutos el sitio público se actualiza.

### Crear el token (una sola vez)

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
2. *Repository access*: **Only select repositories** → `hoja-de-vida`
3. *Permissions* → **Contents: Read and write**
4. Genera el token y pégalo en el panel (puedes marcar "Recordar en este navegador").

## Probar en tu computador

```bash
python -m http.server 8000
```

Luego abre http://localhost:8000 (el sitio) o http://localhost:8000/admin.html (el panel).
