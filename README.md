# Portafolio profesional | Andrés Jaramillo

Sitio estático en español, con HTML, CSS y JavaScript. Incluye fotografía extraída del CV facilitado, trayectoria, proyectos, habilidades, formación, enlaces profesionales, selector de tema y evidencias ampliables.

## Vista local
Abrir `index.html` o ejecutar `python -m http.server 8000` desde la raíz y visitar http://localhost:8000.

## Publicación en GitHub Pages
1. Crear el repositorio público `AndresJG20.github.io` en GitHub.
2. Descomprimir el ZIP y subir el contenido de esta carpeta, incluyendo `assets/`, a la raíz de la rama `main` (no subir solo el ZIP).
3. En Settings > Pages, elegir Deploy from a branch > main > / (root) > Save.
4. Verificar la publicación en Actions y abrir https://andresjg20.github.io/.

## Evidencias y privacidad
- `assets/CV-Andres-Jaramillo-publico.pdf`: copia del CV entregado, con teléfono y correo personal eliminados; conserva LinkedIn, ciudad y fotografía. Revisar la vigencia de la experiencia indicada como actual antes de publicar.
- CaseFlow: captura de su interfaz real con cuatro casos ficticios. Backend y frontend copiados de GitHub y cotejados por hash Git; el navegador se conectó a la API local mediante un puente de pruebas por restricciones de red.
- FlowPilot y DeployLab: respuestas reales generadas mediante FastAPI TestClient con los módulos originales cotejados por hash. Las imágenes son registros formateados de las respuestas; no son interfaces gráficas propias. Los TXT conservan las respuestas ampliadas.
- Revisar el contenido público antes de subirlo. No contiene datos institucionales ni las credenciales de demostración.
