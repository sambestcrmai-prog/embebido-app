// embed.js — hospedado en: https://tudominio.com/embed.js

(function () {
  // ─── CONFIGURACIÓN ───────────────────────────────────────
  var APP_URL = "https://sambestcrmai-prog.github.io/roof-app-public-test/"; // URL de tu app
  var BRAND_COLOR = "#e85d04";               // Color del botón
  var BUTTON_TEXT = "📋 Obtén tu Estimado";
  var WIDGET_WIDTH = "420px";
  // ─────────────────────────────────────────────────────────

  // Evitar que se cargue dos veces
  if (document.getElementById("roofing-widget-container")) return;

  // ── 1. Inyectar estilos CSS ──
  var style = document.createElement("style");
  style.innerHTML = `
    #roofing-widget-btn {
      position: fixed;
      top: 350px;
      right: 0;
      background: ${BRAND_COLOR};
      color: white;
      border: none;
      padding: 14px 18px;
      font-size: 15px;
      font-weight: bold;
      cursor: pointer;
      border-radius: 0 8px 8px 0;
      box-shadow: -3px 3px 12px rgba(0,0,0,0.3);
      z-index: 99998;
      font-family: sans-serif;
      writing-mode: vertical-rl;
      text-orientation: mixed;
      transform: rotate(180deg);
      transition: background 0.2s;
    }
    #roofing-widget-btn:hover {
      background: #c44d02;
    }
    #roofing-widget-container {
      position: fixed;
      top: 0;
      right: -${WIDGET_WIDTH};
      width: ${WIDGET_WIDTH};
      max-width: 100vw;
      height: 100%;
      background: white;
      box-shadow: -4px 0 20px rgba(0,0,0,0.25);
      z-index: 99999;
      transition: right 0.35s ease;
      display: flex;
      flex-direction: column;
    }
    #roofing-widget-container.open {
      right: 0;
    }
    #roofing-widget-header {
      background: ${BRAND_COLOR};
      color: white;
      padding: 14px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: sans-serif;
      font-weight: bold;
      font-size: 15px;
    }
    #roofing-widget-close {
      background: none;
      border: none;
      color: white;
      font-size: 22px;
      cursor: pointer;
      line-height: 1;
    }
    #roofing-widget-iframe {
      flex: 1;
      border: none;
      width: 100%;
    }
    @media (max-width: 480px) {
      #roofing-widget-container {
        width: 100vw;
        right: -100vw;
      }
    }
  `;
  document.head.appendChild(style);

  // ── 2. Crear el botón lateral ──
  var btn = document.createElement("button");
  btn.id = "roofing-widget-btn";
  btn.innerText = BUTTON_TEXT;
  document.body.appendChild(btn);

  // ── 3. Crear el panel lateral ──
  var container = document.createElement("div");
  container.id = "roofing-widget-container";
  container.innerHTML = `
    <div id="roofing-widget-header">
      <span>📋 Estimado de Techo</span>
      <button id="roofing-widget-close">✕</button>
    </div>
    <iframe 
      id="roofing-widget-iframe" 
      src="${APP_URL}" 
      allow="geolocation"
      title="Estimado de Techo">
    </iframe>
  `;
  document.body.appendChild(container);

  // ── 4. Lógica abrir / cerrar ──
  btn.addEventListener("click", function () {
    container.classList.toggle("open");
  });
  document.getElementById("roofing-widget-close").addEventListener("click", function () {
    container.classList.remove("open");
  });

})();