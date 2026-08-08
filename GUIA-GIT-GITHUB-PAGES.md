# Guía de Git y GitHub Pages desde cero

## Antes de empezar

La carpeta `Page` ya está preparada para convertirse en el repositorio local.

Su usuario de GitHub es `ElYohanMR`. Para obtener la dirección gratuita principal:

`https://elyohanmr.github.io`

el repositorio remoto debe llamarse exactamente:

`ElYohanMR.github.io`

GitHub distingue esta página personal de un sitio de proyecto por el nombre exacto del repositorio.

## Decisión importante: repositorio público o privado

GitHub Pages publica el sitio para que cualquier persona pueda visitarlo. En una cuenta personal con GitHub Free, Pages funciona desde repositorios públicos. El uso de Pages desde un repositorio privado requiere un plan compatible, como GitHub Pro.

Aunque el repositorio sea privado, el sitio de Pages seguirá siendo público. Nunca coloque secretos, contraseñas, documentos privados o información que no quiera publicar.

Recomendación inicial:

1. Mantenga el repositorio únicamente en su computadora mientras revisamos el contenido.
2. Cuando esté listo para publicar, decida entre hacerlo público o usar un plan compatible con repositorios privados.

Documentación oficial:

- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Método recomendado: GitHub Desktop

### 1. Añadir el repositorio local

1. Abra GitHub Desktop.
2. Seleccione **File → Add local repository**.
3. Presione **Choose**.
4. Elija:

   `C:\Users\yohan\OneDrive - Estudiantes ITCR\Yohan Web\Page`

5. Presione **Add repository**.

### 2. Revisar el primer cambio

En la columna izquierda aparecerán todos los archivos nuevos. Antes de publicar:

1. Abra `index.html` y revise el sitio.
2. Ejecute `CHECKLIST-PRIVACIDAD.md`.
3. En **Summary**, escriba:

   `Primera versión de Yohan Web`

4. Presione **Commit to main**.

### 3. Publicar el repositorio

1. Presione **Publish repository**.
2. Use el nombre exacto `ElYohanMR.github.io`.
3. Escriba una descripción breve, por ejemplo `Portafolio personal de Yohan Morera`.
4. Si usa GitHub Free y desea publicar con Pages, desmarque **Keep this code private**.
5. Presione **Publish repository**.

Publicar el repositorio es una acción externa. Hágalo solamente después de revisar la privacidad.

### 4. Activar GitHub Pages

1. Abra `https://github.com/ElYohanMR/ElYohanMR.github.io`.
2. Entre a **Settings**.
3. En la barra izquierda, seleccione **Pages**.
4. En **Build and deployment**, elija **Deploy from a branch**.
5. Seleccione la rama `main`.
6. Seleccione la carpeta `/(root)`.
7. Presione **Save**.

La publicación puede tardar algunos minutos. GitHub mostrará la dirección final en la misma sección.

## Cómo publicar cambios después

1. Edite los archivos en Visual Studio Code.
2. Guarde con `Ctrl + S`.
3. Revise la página con Live Preview.
4. Abra GitHub Desktop.
5. Revise la lista de cambios.
6. Escriba un resumen claro, por ejemplo `Actualiza galería musical`.
7. Presione **Commit to main**.
8. Presione **Push origin**.

GitHub Pages actualizará el sitio después del envío.

## Método opcional desde la terminal

Abra la terminal integrada de Visual Studio Code en la carpeta `Page`.

### Primera publicación

```powershell
git status
git add .
git commit -m "Primera versión de Yohan Web"
git remote add origin https://github.com/ElYohanMR/ElYohanMR.github.io.git
git push -u origin main
```

No ejecute `git remote add origin` si GitHub Desktop ya configuró el remoto.

### Actualizaciones posteriores

```powershell
git status
git add .
git commit -m "Describe aquí el cambio"
git push
```

## Dominio personalizado futuro

Cuando compre `yohanmorera.com` o `yohanmr.com`, no cree manualmente un archivo `CNAME` sin configurar antes los registros DNS. GitHub permite añadir el dominio desde **Settings → Pages → Custom domain**.

## Recuperación básica

Si un cambio rompe la página:

1. No borre la carpeta completa.
2. Abra GitHub Desktop.
3. Revise **History**.
4. Compare el último cambio estable con el actual.
5. Pida ayuda antes de descartar cambios si no está seguro.
