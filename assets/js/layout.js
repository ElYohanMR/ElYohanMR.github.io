(function () {
  "use strict";

  function rootPath() {
    return document.body?.dataset.root || ".";
  }

  class SiteLoader extends HTMLElement {
    connectedCallback() {
      const root = rootPath();
      this.innerHTML = `
        <div class="loader" data-loader aria-hidden="true">
          <div class="loader__inner">
            <img class="loader__logo" src="${root}/assets/images/brand/logo-ymr-v2.png" alt="">
            <div class="loader__line"></div>
          </div>
        </div>`;
    }
  }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const root = rootPath();
      this.innerHTML = `
        <a class="skip-link" href="#contenido" data-es="Ir al contenido" data-en="Skip to content">Ir al contenido</a>
        <header class="site-header">
          <div class="container nav-shell">
            <a class="brand" href="${root}/index.html" aria-label="Yohan Morera — Inicio">
              <img src="${root}/assets/images/brand/logo-ymr-v2.png" alt="Logotipo de Yohan Morera">
              <span class="brand__text">Yohan Morera<small>Portafolio personal</small></span>
            </a>
            <nav class="primary-nav" aria-label="Navegación principal">
              <ul>
                <li><a href="${root}/index.html" data-nav="inicio" data-es="Inicio" data-en="Home">Inicio</a></li>
                <li><a href="${root}/computacion.html" data-nav="computacion" data-es="Computación" data-en="Computing">Computación</a></li>
                <li><a href="${root}/electronica.html" data-nav="electronica" data-es="Electrónica" data-en="Electronics">Electrónica</a></li>
                <li><a href="${root}/musica.html" data-nav="musica" data-es="Música" data-en="Music">Música</a></li>
                <li><a href="${root}/clases.html" data-nav="clases" data-es="Clases" data-en="Lessons">Clases</a></li>
                <li><a href="${root}/contacto.html" data-nav="contacto" data-es="Contacto" data-en="Contact">Contacto</a></li>
              </ul>
            </nav>
            <div class="nav-actions">
              <button class="language-button" type="button" data-language-toggle aria-label="Read this site in English">EN</button>
              <button class="icon-button" type="button" data-theme-toggle aria-label="Activar tema oscuro">☾</button>
            </div>
          </div>
        </header>`;
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const root = rootPath();
      this.innerHTML = `
        <!-- EDITAR CINTA INFERIOR: cambia aquí el título, correo y WhatsApp. Si modificas el título, actualiza data-es y data-en. -->
        <aside class="contact-ribbon" aria-label="Contacto rápido">
          <div class="container contact-ribbon__inner">
            <strong data-es="Contacto profesional:" data-en="Professional contact">Contacto profesional</strong>
            <a href="mailto:yohanmr2005@gmail.com">yohanmr2005@gmail.com</a>
            <span aria-hidden="true">•</span>
            <a href="https://wa.me/50660745291" target="_blank">+506 6074-5291</a>
          </div>
        </aside>
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <div class="footer-brand">
                  <img src="${root}/assets/images/brand/logo-ymr-v2.png" alt="Logotipo de Yohan Morera">
                  <div><h3>Yohan Morera Ramírez</h3><p data-es="Computación, electrónica, música y enseñanza." data-en="Computing, electronics, music, and teaching.">Computación, electrónica, música y enseñanza.</p></div>
                </div>
              </div>
              <div>
                <h4 data-es="Explorar" data-en="Explore">Explorar</h4>
                <ul class="footer-links">
                  <li><a href="${root}/computacion.html" data-es="Ingeniería en Computación" data-en="Computer Engineering">Ingeniería en Computación</a></li>
                  <li><a href="${root}/electronica.html" data-es="Electrónica Industrial" data-en="Industrial Electronics">Electrónica Industrial</a></li>
                  <li><a href="${root}/musica.html" data-es="Música y saxofón" data-en="Music and saxophone">Música y saxofón</a></li>
                  <li><a href="${root}/clases.html" data-es="Clases y tutorías" data-en="Lessons and tutoring">Clases y tutorías</a></li>
                </ul>
              </div>
              <div>
                <h4 data-es="Conectar" data-en="Connect">Conectar</h4>
                <ul class="footer-links">
                  <li><a href="https://github.com/ElYohanMR" target="_blank">GitHub</a></li>
                  <li><a href="https://www.linkedin.com/in/yohanmr/" target="_blank">LinkedIn</a></li>
                  <li><a href="https://www.instagram.com/el_yohanmr/" target="_blank">Instagram</a></li>
                  <li><a href="${root}/contacto.html" data-es="Todos los contactos" data-en="All contact options">Todos los contactos</a></li>
                </ul>
              </div>
            </div>
            <!-- FRANJA FINAL: el año se actualiza solo; edita aquí el nombre y la ubicación. -->
            <div class="footer-bottom">
              <span>© <span data-current-year></span> Yohan Morera Ramírez.</span>
              <span data-es="Atenas, Alajuela, Costa Rica" data-en="Atenas, Alajuela, Costa Rica">Atenas, Alajuela, Costa Rica</span>
            </div>
          </div>
        </footer>
        <div class="floating-actions" aria-label="Acciones rápidas">
          <a class="float-button" href="https://wa.me/50660745291" target="_blank" aria-label="WhatsApp profesional" title="WhatsApp profesional">WA</a>
          <a class="float-button float-button--top" href="#" data-back-to-top aria-label="Volver arriba" title="Volver arriba"><img src="${root}/assets/images/brand/logo-ymr-v2.png" alt=""></a>
        </div>`;
    }
  }

  customElements.define("site-loader", SiteLoader);
  customElements.define("site-header", SiteHeader);
  customElements.define("site-footer", SiteFooter);
})();
