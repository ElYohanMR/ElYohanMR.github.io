# Guía para editar Yohan Web

Esta guía está pensada para trabajar desde cero en **Visual Studio Code**.

## 1. Abrir el proyecto correctamente

1. Abra Visual Studio Code.
2. Seleccione **Archivo → Abrir carpeta**.
3. Elija:

   `C:\Users\yohan\OneDrive - Estudiantes ITCR\Yohan Web\Page`

4. Confirme que en el panel izquierdo aparezcan `index.html`, `computacion.html`, `electronica.html`, `musica.html`, `clases.html` y `contacto.html`.

Abra siempre la carpeta completa, no solamente un archivo.

## 2. Extensiones recomendadas

Visual Studio Code mostrará una recomendación automática. Las extensiones principales son:

- **Live Preview**: abre la página y actualiza la vista cuando guarda cambios.
- **Prettier - Code formatter**: mantiene HTML, CSS y JavaScript ordenados.

Para instalarlas manualmente:

1. Presione `Ctrl + Shift + X`.
2. Busque el nombre de la extensión.
3. Seleccione **Instalar**.

## 3. Ver la página mientras edita

1. Abra `index.html`.
2. Presione `Ctrl + Shift + P`.
3. Escriba **Live Preview: Show Preview**.
4. Guarde cambios con `Ctrl + S`.

También puede hacer doble clic en `index.html` desde el Explorador de archivos de Windows. Live Preview es preferible porque se comporta más parecido al sitio publicado.

## 4. Cambiar datos de contacto

Abra `assets/js/site-config.js`. Allí encontrará:

```js
emails: {
  work: "yohanmr2005@gmail.com",
  music: "yohanmoreraramirez@gmail.com"
},
whatsapp: "50660745291"
```

Conserve el WhatsApp en formato internacional, sin `+`, espacios ni guiones.

Los textos visibles y los enlaces principales también aparecen en `contacto.html` y en `assets/js/layout.js`. Si cambia un correo o teléfono, use la búsqueda global de VS Code (`Ctrl + Shift + F`) para sustituirlo en todos los archivos.

## 5. Cambiar textos

Cada texto traducible tiene dos versiones:

```html
<h2
  data-es="Texto en español"
  data-en="Text in English">
  Texto en español
</h2>
```

Para editarlo:

1. Cambie `data-es`.
2. Cambie `data-en`.
3. Cambie el texto que queda entre `>` y `</h2>` para que coincida con español.

No elimine los atributos `data-es` y `data-en`; permiten que el botón de idioma funcione.

## 6. Reemplazar fotografías

Las imágenes están organizadas en:

```text
assets/images/profile/
assets/images/electronics/
assets/images/music/
assets/images/brand/
```

La forma más sencilla de sustituir una foto es conservar el mismo nombre. Por ejemplo:

1. Prepare la nueva fotografía.
2. Nómbrela `portrait-formal.jpeg`.
3. Reemplace `assets/images/profile/portrait-formal.jpeg`.
4. Recargue la vista.

Recomendaciones:

- Use JPG o WebP para fotografías.
- Procure que cada fotografía pese menos de 1 MB.
- No publique imágenes internas de empresas sin autorización.
- No quite marcas de agua o créditos presentes en fotografías de terceros.

## 7. Añadir un proyecto

### En la lista

Abra `computacion.html` o `electronica.html` y copie una tarjeta existente dentro de `.project-grid`.

Cambie:

- título;
- descripción;
- tecnologías;
- enlace;
- categoría del atributo `data-category`, si aplica.

### Crear su ficha detallada

1. Copie un archivo similar dentro de `projects/`.
2. Cambie el nombre, por ejemplo `mi-nuevo-proyecto.html`.
3. Actualice título, resumen, herramientas y aprendizajes.
4. Enlace la tarjeta con:

```html
href="projects/mi-nuevo-proyecto.html"
```

Dentro de archivos de `projects/`, las rutas a imágenes y estilos comienzan con `../`.

## 8. Añadir los CV

Lea `documents/README.md`. Cuando tenga un PDF definitivo:

1. Cópielo a `documents/`.
2. Abra la página donde desea mostrarlo.
3. Añada un enlace al documento dentro de una sección apropiada.

Ejemplo:

```html
<a class="button" href="documents/cv-computacion.pdf" target="_blank">
  Abrir CV
</a>
```

Recuerde agregar también `data-es` y `data-en` si el texto del botón debe traducirse.

## 9. Editar las clases ofrecidas

Abra `clases.html`. Allí puede cambiar:

- niveles de matemáticas;
- cursos universitarios disponibles;
- contenidos de las clases de saxofón;
- forma de trabajo;
- mensajes preparados de WhatsApp.

Cuando cambie una clase, actualice siempre su versión en español (`data-es`) y en inglés (`data-en`). No anuncie horarios, precios o modalidades hasta tenerlos confirmados.

## 10. Cambiar colores

Abra `assets/css/styles.css`.

Los colores generales están en `:root`. Los colores de cada área están en:

```css
body.page-computacion { ... }
body.page-electronica { ... }
body.page-musica { ... }
body.page-clases { ... }
body.page-contacto { ... }
```

Cambie solo los valores hexadecimales o las variables `--accent` y `--accent-2` al principio. Guarde y revise en tema claro y oscuro.

## 11. Comprobación antes de guardar una versión

- Abra todas las páginas desde el menú.
- Pruebe español e inglés.
- Pruebe tema claro y oscuro.
- Revise enlaces de redes.
- Revise la página en una ventana estrecha.
- Confirme que ninguna imagen falta.
- Ejecute la lista `CHECKLIST-PRIVACIDAD.md`.

## 12. Si algo se rompe

No borre archivos al azar. Use Git o GitHub Desktop para volver al último cambio estable, o comparta el error junto con el archivo que estaba editando.
