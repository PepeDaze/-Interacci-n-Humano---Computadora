const STORAGE_KEY = 'rutafacil_state_v1';

const ICONS = {
  bus: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 17v2M16 17v2M8 14h.01M16 14h.01" stroke-linecap="round"/></svg>',
  route: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M12 19h4.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H12" stroke-linecap="round"/></svg>',
  commute: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17H4a2 2 0 0 1-2-2V7a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8a2 2 0 0 1-2 2h-1" stroke-linecap="round"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/><path d="M10 17h4" stroke-linecap="round"/></svg>',
  chart: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M8 17v-5M13 17V7M18 17v-8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  checkPlain: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  checkAll: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L7 17l-5-5M22 10l-7.5 7.5L13 16" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  clock: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>',
  warning: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke-linejoin="round"/><path d="M12 9v4M12 17h.01" stroke-linecap="round"/></svg>',
  alert: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><path d="M12 8v4M12 16h.01" stroke-linecap="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>',
  minus: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14" stroke-linecap="round"/></svg>',
  crosshair: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke-linecap="round"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  map: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6zM9 3v15M15 6v15" stroke-linejoin="round"/></svg>',
  send: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke-linejoin="round"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  wifiOff: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.17-2.69M19 13a10 10 0 0 0-2.54-1.82M12 20h.01" stroke-linecap="round"/></svg>',
  download: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  users: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke-linecap="round"/></svg>',
  headset: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
  user: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21a8 8 0 0 0-16 0" stroke-linecap="round"/><circle cx="12" cy="8" r="4"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0" stroke-linecap="round"/></svg>',
  info: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" class="icon-svg-sm" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" class="icon-svg" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>',
};

const NAV_ITEMS = [
  { id: 'monitoreo', label: 'Monitoreo en Vivo', shortcut: '[1]', icon: ICONS.bus },
  { id: 'rutas', label: 'Rutas', shortcut: '[2]', icon: ICONS.route },
  { id: 'unidades', label: 'Unidades', shortcut: '[3]', icon: ICONS.commute },
  { id: 'reportes', label: 'Reportes', shortcut: '[4]', icon: ICONS.chart },
  { id: 'alertas', label: 'Alertas', shortcut: '[5]', icon: ICONS.bell },
];

const state = {
  phpEnabled: false,
  activeView: 'monitoreo',
  data: {
    resolvedTodayBase: 14,
    units: [],
    routes: [],
    alerts: [],
    reports: {},
  },
  // UI states per view
  live: {
    sideFilter: 'all',
    zoom: 1,
    selectedMarkerId: null,
    mapToast: null,
    secondsAgo: 4,
  },
  routes: {
    search: '',
    filter: 'all',
    selectedId: null,
  },
  units: {
    filter: 'todas',
  },
  reports: {
    range: '7d',
  },
  alerts: {
    filter: 'todas',
  },
  modal: null,
  toastTimer: null,
  mapToastTimer: null,
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const banner = document.getElementById('toast-banner');
  const text = document.getElementById('toast-message');
  if (!banner || !text) return;
  text.textContent = message;
  banner.classList.remove('hidden');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    banner.classList.add('hidden');
  }, 3200);
}

function saveLocalFallback() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  } catch {
    // Ignorar errores de cuota de almacenamiento
  }
}

async function loadInitialData() {
  // 1. Intentar cargar desde PHP API
  try {
    const phpRes = await fetch('./api/fleet.php', { headers: { Accept: 'application/json' } });
    const contentType = phpRes.headers.get('content-type') || '';
    if (phpRes.ok && contentType.includes('application/json')) {
      const payload = await phpRes.json();
      if (payload && payload.ok && payload.data) {
        state.phpEnabled = true;
        state.data = payload.data;
        state.routes.selectedId = state.data.routes[0]?.id ?? null;
        return;
      }
    }
  } catch {
    // Sin servidor PHP; usar respaldo estático
  }

  // 2. Respaldo estático (GitHub Pages / Vite)
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.units) && Array.isArray(parsed.routes)) {
        state.data = parsed;
        state.routes.selectedId = state.data.routes[0]?.id ?? null;
        return;
      }
    }
  } catch {
    // Continuar con fleet.json
  }

  const res = await fetch('./data/fleet.json');
  state.data = await res.json();
  state.routes.selectedId = state.data.routes[0]?.id ?? null;
}

async function mutateBackend(action, payload) {
  if (state.phpEnabled) {
    try {
      const res = await fetch('./api/fleet.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ action, ...payload }),
      });
      const json = await res.json();
      if (res.ok && json.ok && json.data) {
        state.data = json.data;
        return true;
      }
    } catch {
      // Continuar con actualización local si falla red
    }
  }
  return false;
}

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  const unreadCount = state.data.alerts.filter(
    (a) => a.unread && a.category !== 'resueltas'
  ).length;

  nav.innerHTML = NAV_ITEMS.map((item) => {
    const isActive = state.activeView === item.id;
    const badgeHtml =
      item.id === 'alertas' && unreadCount > 0
        ? `<span class="nav-badge tabular-nums">${unreadCount}</span>`
        : '';
    return `
      <button
        type="button"
        class="nav-item ${isActive ? 'active' : ''}"
        data-nav="${item.id}"
        aria-current="${isActive ? 'page' : 'false'}"
      >
        <span class="nav-item-label">
          ${item.icon}
          <span>${item.label}</span>
        </span>
        <span class="nav-item-right">
          ${badgeHtml}
          <span class="nav-shortcut tabular-nums">${item.shortcut}</span>
        </span>
      </button>
    `;
  }).join('');

  nav.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeView = btn.getAttribute('data-nav');
      closeMobileMenu();
      renderApp();
    });
  });
}

function openMobileMenu() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('mobile-backdrop')?.classList.remove('hidden');
}

function closeMobileMenu() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('mobile-backdrop')?.classList.add('hidden');
}

function focusUnitOnMap(unitId) {
  state.activeView = 'monitoreo';
  state.live.selectedMarkerId = unitId;
  state.live.zoom = 1.18;
  state.live.mapToast = `Mapa enfocado en unidad ${unitId}`;
  clearTimeout(state.mapToastTimer);
  state.mapToastTimer = setTimeout(() => {
    state.live.mapToast = null;
    if (state.activeView === 'monitoreo') renderView();
  }, 2400);
  renderApp();
}

function renderMonitoreoView() {
  const { units, routes, alerts } = state.data;
  const totalUnits = 42 + units.length;
  const activeInRoute =
    39 + units.filter((u) => u.status === 'en-ruta' || u.status === 'con-retraso').length;
  const activeDelays = 2 + units.filter((u) => u.status === 'con-retraso').length;
  const criticalAlerts = alerts.filter((a) => a.category === 'criticas').length;

  const activeSet = units.filter((u) => u.status !== 'en-taller');
  const filteredSide = activeSet.filter((u) => {
    if (state.live.sideFilter === 'delay') return u.status === 'con-retraso';
    if (state.live.sideFilter === 'alert') return u.status === 'alerta' || u.status === 'sin-gps';
    return true;
  });

  const selectedUnit = units.find((u) => u.id === state.live.selectedMarkerId) || null;

  const routePaths = routes
    .slice(0, 3)
    .map((r, i) => {
      const stroke = r.status === 'desvio' ? '#ba1a1a' : '#1a5bce';
      const dash = i === 0 || r.status === 'desvio' ? 'stroke-dasharray="10 6"' : '';
      return `<path d="${escapeHtml(r.svgPath)}" stroke="${stroke}" ${dash} stroke-width="${i === 0 ? 5 : 4}" stroke-linecap="round" opacity="0.88" />`;
    })
    .join('');

  const markersHtml = activeSet
    .map((u) => {
      const isSelected = state.live.selectedMarkerId === u.id;
      let cls = 'map-marker-primary';
      let icon = ICONS.bus;
      if (u.status === 'alerta' || u.status === 'sin-gps') {
        cls = 'map-marker-alert';
        icon = ICONS.alert;
      } else if (u.status === 'con-retraso') {
        cls = 'map-marker-delay';
        icon = ICONS.warning;
      }
      return `
        <button
          type="button"
          class="map-marker ${cls} ${isSelected ? 'selected' : ''}"
          style="left: ${u.mapPosition.x}%; top: ${u.mapPosition.y}%;"
          data-marker-unit="${escapeHtml(u.id)}"
          aria-label="Unidad ${escapeHtml(u.id)}, ${escapeHtml(u.routeName)}"
        >
          ${icon}
          <span class="tabular-nums">${escapeHtml(u.id)}</span>
        </button>
      `;
    })
    .join('');

  const sideRowsHtml = filteredSide.length
    ? filteredSide
        .map((u) => {
          let tone = 'tone-primary';
          let statusColor = 'color: var(--primary);';
          let statusLabel = '• En ruta';
          let icon = ICONS.bus;
          if (u.status === 'alerta') {
            tone = 'tone-error';
            statusColor = 'color: var(--error);';
            statusLabel = '• Alerta';
            icon = ICONS.alert;
          } else if (u.status === 'sin-gps') {
            tone = 'tone-error';
            statusColor = 'color: var(--error);';
            statusLabel = '• Sin GPS';
            icon = ICONS.wifiOff;
          } else if (u.status === 'con-retraso') {
            tone = 'tone-tertiary';
            statusColor = 'color: var(--on-tertiary-fixed-variant);';
            statusLabel = `• +${u.delayMinutes ?? 7} min`;
            icon = ICONS.warning;
          }
          const speedText = u.speedKmh !== null ? `${u.speedKmh} km/h` : '-- km/h';
          return `
            <div class="unit-item ${state.live.selectedMarkerId === u.id ? 'focused' : ''}">
              <button type="button" class="unit-item-btn" data-focus-unit="${escapeHtml(u.id)}">
                <span class="unit-item-icon ${tone}">${icon}</span>
                <div style="min-width:0;">
                  <div class="unit-item-title">
                    <span class="tabular-nums">${escapeHtml(u.id)}</span>
                    <span style="font-size:11px; ${statusColor}">${statusLabel}</span>
                  </div>
                  <p class="unit-item-sub">${escapeHtml(u.routeName)} · <span class="tabular-nums">${speedText}</span></p>
                </div>
              </button>
              <button type="button" class="btn-arrow" data-inspect-unit="${escapeHtml(u.id)}" aria-label="Ver detalles de ${escapeHtml(u.id)}">
                ${ICONS.arrowRight}
              </button>
            </div>
          `;
        })
        .join('')
    : '<div class="search-empty">No hay unidades en esta categoría.</div>';

  const popoverHtml = selectedUnit
    ? `
      <div class="map-popover">
        <div>
          <div style="font-weight:700; font-size:14px;" class="tabular-nums">${escapeHtml(selectedUnit.id)} · ${escapeHtml(selectedUnit.routeName)}</div>
          <div style="font-size:12px; color:var(--on-surface-variant); margin-top:2px;">
            ${escapeHtml(selectedUnit.operator)} · <span class="tabular-nums">${selectedUnit.speedKmh !== null ? `${selectedUnit.speedKmh} km/h` : 'Sin GPS'}</span>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-soft-primary" style="height:36px; padding:0 12px;" data-inspect-unit="${escapeHtml(selectedUnit.id)}">Ver ficha</button>
          <button type="button" class="btn-primary" style="height:36px; padding:0 12px;" data-open-dispatch="${escapeHtml(selectedUnit.id)}">Despachar</button>
        </div>
      </div>
    `
    : '';

  return `
    <div class="view-stack">
      <section class="kpi-grid" aria-label="Métricas operativas en tiempo real">
        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Unidades Activas</span>
            <span class="kpi-icon-box tone-primary">${ICONS.bus}</span>
          </div>
          <div class="kpi-bottom">
            <div class="kpi-value tabular-nums">${activeInRoute} <span class="kpi-value-sub">/ ${totalUnits}</span></div>
            <span class="status-chip tone-primary">${ICONS.check} En ruta</span>
          </div>
        </article>
        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Puntualidad Global</span>
            <span class="kpi-icon-box tone-secondary">${ICONS.clock}</span>
          </div>
          <div class="kpi-bottom">
            <div class="kpi-value tabular-nums">91%</div>
            <span class="status-chip tone-secondary">Óptimo</span>
          </div>
        </article>
        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Retrasos Activos</span>
            <span class="kpi-icon-box tone-tertiary">${ICONS.warning}</span>
          </div>
          <div class="kpi-bottom">
            <div class="kpi-value tabular-nums">${activeDelays}</div>
            <span class="status-chip tone-tertiary">Demora &gt; 5 min</span>
          </div>
        </article>
        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Alertas Críticas</span>
            <span class="kpi-icon-box tone-error">${ICONS.alert}</span>
          </div>
          <div class="kpi-bottom">
            <div class="kpi-value tabular-nums" style="color:var(--error);">${criticalAlerts}</div>
            <span class="status-chip tone-error">Requiere atención</span>
          </div>
        </article>
      </section>

      <section class="split-grid-12" aria-label="Mapa de rastreo y lista de unidades">
        <div class="map-card col-span-8">
          <div class="map-canvas-wrap" style="transform: scale(${state.live.zoom});">
            <img src="./assets/images/tuxpan_map_view.jpg" alt="Mapa urbano de Tuxpan, Veracruz" class="map-image" referrerpolicy="no-referrer" />
            <div class="map-svg-overlay">
              <svg viewBox="0 0 800 540" preserveAspectRatio="none" style="width:100%; height:100%;" fill="none" aria-hidden="true">
                ${routePaths}
              </svg>
            </div>
            ${markersHtml}
          </div>

          <div class="map-floating-top">
            <div class="map-pill-info">
              <span style="font-weight:600; font-size:14px;">Tuxpan, Veracruz</span>
              <span style="font-size:12px; color:var(--on-surface-variant);">· Río Tuxpan / Blvd. J. Reyes Heroles / Centro</span>
            </div>
            ${state.live.mapToast ? `<div class="map-toast-pill">${escapeHtml(state.live.mapToast)}</div>` : ''}
          </div>

          ${popoverHtml}

          <div class="map-controls">
            <div class="zoom-group">
              <button type="button" class="zoom-btn" id="btn-zoom-in" aria-label="Acercar mapa">${ICONS.plus}</button>
              <button type="button" class="zoom-btn" id="btn-zoom-out" aria-label="Alejar mapa">${ICONS.minus}</button>
            </div>
            <button type="button" class="center-map-btn" id="btn-center-map">
              <span style="color:var(--primary-container); display:inline-flex;">${ICONS.crosshair}</span>
              <span>Centrar Mapa</span>
              <span style="font-size:11px; color:var(--on-surface-variant);">[M]</span>
            </button>
          </div>
        </div>

        <aside class="panel-card col-span-4" aria-label="Unidades y Alertas Recientes">
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div class="panel-header">
              <h2 class="panel-title">Unidades y Alertas</h2>
              <button type="button" class="btn-primary" data-open-dispatch="">
                ${ICONS.plus}
                <span>Despachar Unidad</span>
              </button>
            </div>

            <div class="segmented-tabs" role="tablist" aria-label="Filtrar unidades">
              <button type="button" class="segmented-tab ${state.live.sideFilter === 'all' ? 'active' : ''}" data-side-filter="all">Todas</button>
              <button type="button" class="segmented-tab ${state.live.sideFilter === 'delay' ? 'active' : ''}" data-side-filter="delay">Con retraso</button>
              <button type="button" class="segmented-tab ${state.live.sideFilter === 'alert' ? 'active' : ''}" data-side-filter="alert">Alertas</button>
            </div>

            <div class="unit-list">
              ${sideRowsHtml}
            </div>
          </div>

          <div class="panel-footer-bar">
            <span>Última actualización</span>
            <span id="live-seconds-ago" class="tabular-nums" style="color:var(--on-surface);">Hace ${state.live.secondsAgo} seg</span>
          </div>
        </aside>
      </section>

      <footer class="shortcut-footer" aria-label="Atajos de teclado">
        <div class="shortcut-list">
          <span class="kpi-label">Atajos de teclado:</span>
          <span><kbd class="kbd-chip">Ctrl+K</kbd> <span style="color:var(--on-surface-variant);">Buscar</span></span>
          <span><kbd class="kbd-chip">M</kbd> <span style="color:var(--on-surface-variant);">Centrar Mapa</span></span>
          <span><kbd class="kbd-chip">F</kbd> <span style="color:var(--on-surface-variant);">Filtrar Alertas</span></span>
        </div>
        <span style="font-size:11px; font-weight:600; color:var(--on-surface-variant);">Red Tuxpan · Cobertura 24/7</span>
      </footer>
    </div>
  `;
}

function renderRutasView() {
  const { routes } = state.data;
  const q = state.routes.search.trim().toLowerCase();
  const filtered = routes.filter((r) => {
    const matchesQ =
      !q || r.name.toLowerCase().includes(q) || r.endpoints.toLowerCase().includes(q);
    const matchesStatus = state.routes.filter === 'all' || r.status === state.routes.filter;
    return matchesQ && matchesStatus;
  });

  const selected =
    routes.find((r) => r.id === state.routes.selectedId) || filtered[0] || routes[0];
  const detourRoutes = routes.filter((r) => r.status === 'desvio');
  const avgInterval = Math.round(
    routes.reduce((sum, r) => sum + r.intervalMinutes, 0) / Math.max(1, routes.length)
  );

  const tableRowsHtml = filtered.length
    ? filtered
        .map((r) => {
          const isSelected = selected && selected.id === r.id;
          const badge =
            r.status === 'desvio'
              ? `<span class="status-chip tone-error">${ICONS.warning} Desvío Activo</span>`
              : `<span class="status-chip tone-primary">${ICONS.check} Operación Normal</span>`;
          return `
            <tr class="${isSelected ? 'row-selected' : ''}" data-select-route="${escapeHtml(r.id)}" style="cursor:pointer;">
              <td>
                <div style="display:flex; align-items:center; gap:10px;">
                  <span class="kbd-chip">[${r.shortcutIndex}]</span>
                  <div>
                    <div style="font-weight:600; font-size:15px;">${escapeHtml(r.name)}</div>
                    <div style="font-size:12px; color:var(--on-surface-variant);">${escapeHtml(r.endpoints)}</div>
                  </div>
                </div>
              </td>
              <td>${badge}</td>
              <td class="text-right tabular-nums" style="font-weight:600;">${r.activeUnits}</td>
              <td class="text-right tabular-nums" style="font-weight:600;">${r.intervalMinutes} min</td>
              <td class="text-right">
                <button type="button" class="btn-secondary" data-edit-route="${escapeHtml(r.id)}">
                  ${ICONS.map}
                  <span>Editar / Ver Mapa</span>
                </button>
              </td>
            </tr>
          `;
        })
        .join('')
    : '<tr><td colspan="5" class="search-empty">No se encontraron rutas con los filtros seleccionados.</td></tr>';

  return `
    <div class="view-stack">
      <section class="section-header section-header-row">
        <div>
          <div class="kicker-row">
            <span class="kicker-primary">02 · Red Urbana</span>
            <span class="kicker-muted">· Tuxpan, Veracruz</span>
          </div>
          <h1 class="page-title">Gestión de Rutas</h1>
        </div>

        <div class="filter-group">
          <div class="search-input-box" style="width:240px;">
            <span class="search-icon">${ICONS.search}</span>
            <input id="route-search-input" type="search" class="search-input" style="background:var(--surface-lowest); box-shadow:var(--shadow-sm);" placeholder="Filtrar ruta... [F]" value="${escapeHtml(state.routes.search)}" />
          </div>

          <div class="filter-pill-bar" role="group" aria-label="Filtrar por estado">
            <button type="button" class="filter-tab-btn ${state.routes.filter === 'all' ? 'active' : ''}" data-route-filter="all">Todas</button>
            <button type="button" class="filter-tab-btn ${state.routes.filter === 'normal' ? 'active' : ''}" data-route-filter="normal">Normal</button>
            <button type="button" class="filter-tab-btn ${state.routes.filter === 'desvio' ? 'active' : ''}" data-route-filter="desvio">Desvío</button>
          </div>

          <button type="button" class="btn-primary" id="btn-routes-new">
            ${ICONS.plus}
            <span>Nueva Ruta</span>
            <kbd class="kbd-chip" style="background:rgba(255,255,255,0.2); color:#fff; box-shadow:none;">[N]</kbd>
          </button>
        </div>
      </section>

      <section class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Rutas Activas</span>
            <span class="kpi-icon-box tone-primary">${ICONS.route}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${routes.length + 8}</span>
            <svg width="80" height="32" viewBox="0 0 80 32" fill="none" style="color:var(--primary);" aria-hidden="true">
              <path d="M2 24L16 20L30 22L44 12L58 14L78 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="kpi-subtext">100% flota en servicio</span>
        </article>

        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Frecuencia Promedio</span>
            <span class="kpi-icon-box tone-secondary">${ICONS.clock}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${avgInterval} min</span>
            <svg width="80" height="32" viewBox="0 0 80 32" fill="none" style="color:var(--secondary);" aria-hidden="true">
              <rect x="4" y="14" width="10" height="16" rx="2" fill="currentColor" opacity="0.4"/>
              <rect x="20" y="10" width="10" height="20" rx="2" fill="currentColor" opacity="0.6"/>
              <rect x="36" y="6" width="10" height="24" rx="2" fill="currentColor"/>
              <rect x="52" y="12" width="10" height="18" rx="2" fill="currentColor" opacity="0.7"/>
              <rect x="68" y="8" width="10" height="22" rx="2" fill="currentColor" opacity="0.85"/>
            </svg>
          </div>
          <span class="kpi-subtext">Meta operativa: ≤ 10 min</span>
        </article>

        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Cobertura Urbana</span>
            <span class="kpi-icon-box tone-primary">${ICONS.crosshair}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">94%</span>
            <svg width="40" height="40" viewBox="0 0 36 36" style="color:var(--primary);" aria-hidden="true">
              <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="4" opacity="0.2"/>
              <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="82.7 88" stroke-linecap="round" transform="rotate(-90 18 18)"/>
            </svg>
          </div>
          <span class="kpi-subtext">Zona Centro, Barra y Santiago</span>
        </article>

        <article class="kpi-card kpi-card-error">
          <div class="kpi-card-top">
            <span class="kpi-label">Rutas con Desvío</span>
            <span class="kpi-icon-box tone-error-solid">${ICONS.warning}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums" style="color:var(--on-error-container);">${detourRoutes.length}</span>
            ${detourRoutes[0] ? `<span class="status-chip" style="background:var(--surface-lowest); color:var(--on-error-container);">${escapeHtml(detourRoutes[0].name.split(' ').slice(0, 2).join(' '))}</span>` : ''}
          </div>
          <span class="kpi-subtext" style="color:var(--on-error-container);">${escapeHtml(detourRoutes[0]?.detourNote ?? 'Sin incidencias activas')}</span>
        </article>
      </section>

      <section class="split-grid-12">
        <div class="table-card col-span-8">
          <div class="table-card-header">
            <h2 class="panel-title">Directorio Operativo de Rutas</h2>
            <span class="kpi-subtext tabular-nums">Mostrando ${filtered.length} de ${routes.length} rutas</span>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Ruta</th>
                  <th>Estado</th>
                  <th class="text-right">Unidades</th>
                  <th class="text-right">Intervalo</th>
                  <th class="text-right">Acción</th>
                </tr>
              </thead>
              <tbody>${tableRowsHtml}</tbody>
            </table>
          </div>
        </div>

        <aside class="panel-card col-span-4" aria-label="Vista previa de corredor">
          ${
            selected
              ? `
                <div style="display:flex; flex-direction:column; gap:12px;">
                  <div class="panel-header">
                    <span class="kpi-label">Corredor Seleccionado</span>
                    <span class="status-chip ${selected.status === 'desvio' ? 'tone-error' : 'tone-primary'}">
                      ${selected.status === 'desvio' ? 'Desvío Activo' : 'Operación Normal'}
                    </span>
                  </div>
                  <h3 class="panel-title">${escapeHtml(selected.name)}</h3>
                  <div class="corridor-preview-map">
                    <img src="./assets/images/tuxpan_map_view.jpg" alt="Mapa del corredor" referrerpolicy="no-referrer" />
                    <svg viewBox="0 0 800 540" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%;" fill="none" aria-hidden="true">
                      <path d="${escapeHtml(selected.svgPath)}" stroke="${selected.status === 'desvio' ? '#ba1a1a' : '#1a5bce'}" ${selected.status === 'desvio' ? 'stroke-dasharray="12 8"' : ''} stroke-width="8" stroke-linecap="round"/>
                    </svg>
                  </div>
                  <div class="mini-stats-grid">
                    <div class="mini-stat-box">
                      <div class="kpi-subtext">Unidades Activas</div>
                      <div style="font-size:18px; font-weight:600; margin-top:2px;" class="tabular-nums">${selected.activeUnits} unidades</div>
                    </div>
                    <div class="mini-stat-box">
                      <div class="kpi-subtext">Intervalo</div>
                      <div style="font-size:18px; font-weight:600; margin-top:2px;" class="tabular-nums">${selected.intervalMinutes} min</div>
                    </div>
                  </div>
                </div>
              `
              : ''
          }
          <div class="panel-footer-bar">
            <span>Atajos:</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <kbd class="kbd-chip">[N] Nueva</kbd>
              <kbd class="kbd-chip">[F] Filtrar</kbd>
              <kbd class="kbd-chip">[1-4] Ruta</kbd>
            </div>
          </div>
        </aside>
      </section>
    </div>
  `;
}

function renderUnidadesView() {
  const { units } = state.data;
  const counts = {
    total: units.length + 42,
    inRoute: units.filter((u) => u.status === 'en-ruta' || u.status === 'alerta').length + 39,
    delayed: units.filter((u) => u.status === 'con-retraso').length + 1,
    workshop: units.filter((u) => u.status === 'en-taller').length + 3,
    noGps: units.filter((u) => u.status === 'sin-gps').length + 1,
  };

  const filtered = units.filter((u) => {
    if (state.units.filter === 'todas') return true;
    if (state.units.filter === 'en-ruta') return u.status === 'en-ruta' || u.status === 'alerta';
    return u.status === state.units.filter;
  });

  const rowsHtml = filtered
    .map((u) => {
      let tone = 'tone-primary';
      let label = 'En Ruta';
      let icon = ICONS.check;
      if (u.status === 'alerta') {
        tone = 'tone-error';
        label = 'Alerta en Ruta';
        icon = ICONS.warning;
      } else if (u.status === 'con-retraso') {
        tone = 'tone-tertiary';
        label = `Retraso ${u.delayMinutes ?? 8}m`;
        icon = ICONS.warning;
      } else if (u.status === 'en-taller') {
        tone = 'tone-secondary';
        label = 'En Taller';
        icon = ICONS.wrench;
      } else if (u.status === 'sin-gps') {
        tone = 'tone-error';
        label = 'Sin Señal GPS';
        icon = ICONS.wifiOff;
      }
      const speed = u.speedKmh !== null ? `${u.speedKmh} km/h` : '-- km/h';
      return `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:12px;">
              <div class="kpi-icon-box ${tone} tabular-nums" style="font-weight:700;">${escapeHtml(u.economicNumber)}</div>
              <div>
                <div style="font-size:15px; font-weight:600;" class="tabular-nums">${escapeHtml(u.id)}</div>
                <div style="font-size:11px; color:var(--on-surface-variant);" class="tabular-nums">Placa ${escapeHtml(u.plate)}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight:600;">${escapeHtml(u.operator)}</div>
            <div style="font-size:11px; color:var(--on-surface-variant);">${escapeHtml(u.shift)}</div>
          </td>
          <td>
            <div style="font-weight:600;">${escapeHtml(u.routeName)}</div>
            <div style="font-size:11px; color:var(--on-surface-variant);">${escapeHtml(u.corridor)}</div>
          </td>
          <td class="tabular-nums">
            <div style="font-weight:600; ${u.status === 'sin-gps' ? 'color:var(--error);' : u.status === 'con-retraso' ? 'color:var(--tertiary);' : ''}">${speed}</div>
            <div style="font-size:11px; color:${u.status === 'sin-gps' ? 'var(--error)' : 'var(--on-surface-variant)'};">${escapeHtml(u.lastGps)}</div>
          </td>
          <td>
            <span class="status-chip ${tone}">${icon} <span>${label}</span></span>
          </td>
          <td class="text-right">
            <div style="display:inline-flex; gap:8px;">
              <button type="button" class="btn-secondary" data-track-unit="${escapeHtml(u.id)}">${ICONS.crosshair} <span>Rastrear</span></button>
              <button type="button" class="${u.status === 'en-taller' ? 'btn-secondary' : 'btn-primary'}" data-open-dispatch="${escapeHtml(u.id)}">${ICONS.send} <span>Despachar</span></button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  return `
    <div class="view-stack">
      <section class="section-header">
        <div class="section-header section-header-row">
          <div>
            <div class="kicker-row">
              <span class="kicker-primary">Gestión de Flota · Tuxpan, Veracruz</span>
              <span class="kicker-muted">· Telemetría Activa</span>
            </div>
            <h1 class="page-title">Control de Unidades</h1>
          </div>
          <button type="button" class="btn-primary" id="btn-register-unit">
            ${ICONS.plus}
            <span>Registrar Unidad</span>
          </button>
        </div>

        <div class="filter-group" role="group" aria-label="Filtrar unidades por estado">
          <button type="button" class="filter-card-btn ${state.units.filter === 'todas' ? 'active' : ''}" data-unit-filter="todas">
            <span>Todas</span>
            <span class="count-pill tabular-nums" style="${state.units.filter === 'todas' ? 'background:rgba(255,255,255,0.2);' : 'background:var(--surface-container);'}">${counts.total}</span>
          </button>
          <button type="button" class="filter-card-btn ${state.units.filter === 'en-ruta' ? 'active' : ''}" data-unit-filter="en-ruta">
            <span>En Ruta</span>
            <span class="count-pill tone-primary tabular-nums">${counts.inRoute}</span>
          </button>
          <button type="button" class="filter-card-btn ${state.units.filter === 'con-retraso' ? 'active' : ''}" data-unit-filter="con-retraso">
            <span>Con Retraso</span>
            <span class="count-pill tone-tertiary tabular-nums">${counts.delayed}</span>
          </button>
          <button type="button" class="filter-card-btn ${state.units.filter === 'en-taller' ? 'active' : ''}" data-unit-filter="en-taller">
            <span>En Taller</span>
            <span class="count-pill tone-secondary tabular-nums">${counts.workshop}</span>
          </button>
          <button type="button" class="filter-card-btn ${state.units.filter === 'sin-gps' ? 'active' : ''}" data-unit-filter="sin-gps">
            <span>Sin Señal GPS</span>
            <span class="count-pill tone-error tabular-nums">${counts.noGps}</span>
          </button>
        </div>
      </section>

      <section class="kpi-grid">
        <article class="kpi-card kpi-card-split">
          <div class="kpi-card-split-left">
            <span class="kpi-label">Total Flota</span>
            <span class="kpi-value tabular-nums">${counts.total}</span>
            <span class="kpi-subtext">Unidades registradas</span>
          </div>
          <div class="kpi-visual-box tone-primary">
            <svg width="36" height="26" viewBox="0 0 40 28" fill="none" aria-hidden="true">
              <rect x="2" y="14" width="6" height="12" rx="2" fill="currentColor" opacity="0.35"/>
              <rect x="11" y="9" width="6" height="17" rx="2" fill="currentColor" opacity="0.55"/>
              <rect x="20" y="5" width="6" height="21" rx="2" fill="currentColor" opacity="0.75"/>
              <rect x="29" y="2" width="6" height="24" rx="2" fill="currentColor"/>
            </svg>
          </div>
        </article>

        <article class="kpi-card kpi-card-split">
          <div class="kpi-card-split-left">
            <span class="kpi-label">En Operación</span>
            <span class="kpi-value tabular-nums" style="color:var(--primary);">${counts.inRoute}</span>
            <span class="kpi-subtext tabular-nums" style="color:var(--primary);">${((counts.inRoute / counts.total) * 100).toFixed(1)}% disponibilidad</span>
          </div>
          <div class="kpi-visual-box tone-primary">
            <svg width="40" height="40" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="4" opacity="0.2"/>
              <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="77 88" stroke-linecap="round" transform="rotate(-90 18 18)"/>
            </svg>
          </div>
        </article>

        <article class="kpi-card kpi-card-split">
          <div class="kpi-card-split-left">
            <span class="kpi-label">En Mantenimiento</span>
            <span class="kpi-value tabular-nums">${counts.workshop}</span>
            <span class="kpi-subtext" style="color:var(--tertiary);">2 preventivos · 2 taller</span>
          </div>
          <div class="kpi-visual-box tone-tertiary">${ICONS.wrench}</div>
        </article>

        <article class="kpi-card kpi-card-split">
          <div class="kpi-card-split-left">
            <span class="kpi-label">Sin Señal GPS</span>
            <span class="kpi-value tabular-nums" style="color:var(--error);">${counts.noGps}</span>
            <span class="kpi-subtext" style="color:var(--error);">Requiere verificación</span>
          </div>
          <div class="kpi-visual-box tone-error">${ICONS.wifiOff}</div>
        </article>
      </section>

      <section class="table-card">
        <div class="table-card-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="color:var(--primary); display:inline-flex;">${ICONS.bus}</span>
            <h2 class="panel-title" style="font-size:16px;">Unidades Activas y Estado Operativo</h2>
          </div>
          <span class="kpi-subtext tabular-nums">Mostrando ${filtered.length} ${filtered.length === 1 ? 'unidad prioritaria' : 'unidades prioritarias'}</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Número Económico</th>
                <th>Operador Asignado</th>
                <th>Ruta Actual</th>
                <th>Velocidad / Último GPS</th>
                <th>Estado</th>
                <th class="text-right">Acciones Rápidas</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderReportesView() {
  const range = state.reports.range;
  const dataset = state.data.reports[range] || state.data.reports['7d'];
  if (!dataset) return '<div class="search-empty">Cargando reportes...</div>';

  const barsHtml = dataset.routes
    .map((r) => {
      const warn = r.punctualityPct < 90;
      return `
        <div class="bar-row">
          <div class="bar-row-head">
            <span>${escapeHtml(r.name)}</span>
            <span class="tabular-nums" style="font-weight:700;">${r.punctualityPct.toFixed(1)}%</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${warn ? 'warn' : ''} tabular-nums" style="width:${r.punctualityPct}%;">${r.punctualityPct.toFixed(1)}%</div>
          </div>
        </div>
      `;
    })
    .join('');

  const rowsHtml = dataset.routes
    .map((r) => {
      let badge = `<span class="status-chip tone-primary">${ICONS.check} Óptimo</span>`;
      if (r.statusLabel === 'Revisar') {
        badge = `<span class="status-chip tone-tertiary">${ICONS.warning} Revisar</span>`;
      } else if (r.statusLabel === 'Ajuste') {
        badge = `<span class="status-chip tone-secondary">${ICONS.clock} Ajuste</span>`;
      }
      return `
        <tr>
          <td>
            <div style="font-weight:600;">${escapeHtml(r.code)} ${escapeHtml(r.name.split('—')[1]?.trim() ?? r.name)}</div>
            <div style="font-size:12px; color:var(--on-surface-variant);">${escapeHtml(r.corridor)}</div>
          </td>
          <td class="text-right tabular-nums">${r.units}</td>
          <td class="text-right tabular-nums">${Number(r.passengers).toLocaleString('es-MX')}</td>
          <td class="text-right tabular-nums">${r.avgDelayMin.toFixed(1)} min</td>
          <td class="text-right tabular-nums" style="font-weight:700; color:${r.punctualityPct >= 90 ? 'var(--primary)' : 'var(--on-surface)'};">${r.punctualityPct.toFixed(1)}%</td>
          <td>${badge}</td>
        </tr>
      `;
    })
    .join('');

  return `
    <div class="view-stack">
      <section class="section-header section-header-row">
        <div>
          <div class="kicker-row">
            <span class="kicker-primary">04 · Analítica de Flota</span>
            <span class="kicker-muted">· Tuxpan, Veracruz</span>
          </div>
          <h1 class="page-title-lg">Reportes Operativos</h1>
          <p class="page-subtitle">Consolidado de puntualidad, aforo de pasajeros y resolución de incidencias en tiempo real para la red de transporte urbano.</p>
        </div>

        <div class="filter-group">
          <div class="filter-pill-bar" role="group" aria-label="Selector de rango de fechas">
            <button type="button" class="filter-tab-btn ${range === 'today' ? 'active' : ''}" data-report-range="today">Hoy</button>
            <button type="button" class="filter-tab-btn ${range === '7d' ? 'active' : ''}" data-report-range="7d">Últimos 7 días</button>
            <button type="button" class="filter-tab-btn ${range === 'month' ? 'active' : ''}" data-report-range="month">Mes actual</button>
          </div>
          <button type="button" class="btn-primary" id="btn-export-csv">
            ${ICONS.download}
            <span>Exportar CSV / PDF</span>
          </button>
        </div>
      </section>

      <section class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Puntualidad ${range === 'today' ? 'Diaria' : range === '7d' ? 'Semanal' : 'Mensual'}</span>
            <span class="kpi-icon-box tone-primary">${ICONS.clock}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${escapeHtml(dataset.punctualityLabel)}</span>
            <span class="status-chip tone-primary tabular-nums">${escapeHtml(dataset.punctualityDelta)}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${dataset.punctualityPct}%;"></div></div>
        </article>

        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Pasajeros Transportados</span>
            <span class="kpi-icon-box tone-secondary">${ICONS.users}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${escapeHtml(dataset.passengersLabel)}</span>
            <span class="status-chip tone-secondary">${ICONS.check} ${escapeHtml(dataset.passengersGoal)}</span>
          </div>
          <span class="kpi-subtext tabular-nums">${escapeHtml(dataset.passengersDailyAvg)}</span>
        </article>

        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Tiempo Promedio de Retraso</span>
            <span class="kpi-icon-box tone-tertiary">${ICONS.clock}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${escapeHtml(dataset.avgDelayLabel)}</span>
            <span class="status-chip tone-tertiary tabular-nums">${escapeHtml(dataset.avgDelayDelta)}</span>
          </div>
          <span class="kpi-subtext tabular-nums">Límite operativo: 5.0 min</span>
        </article>

        <article class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Incidencias Resueltas</span>
            <span class="kpi-icon-box tone-primary">${ICONS.check}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${escapeHtml(dataset.resolvedRateLabel)}</span>
            <span class="status-chip tone-primary tabular-nums">${escapeHtml(dataset.resolvedFraction)}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${dataset.resolvedRatePct}%; background:var(--inverse-surface);"></div></div>
        </article>
      </section>

      <section class="split-grid-12">
        <div class="panel-card col-span-5">
          <div class="panel-header" style="align-items:flex-start; flex-wrap:wrap;">
            <div>
              <span class="kicker-primary" style="font-size:11px;">Comparativa por corredor</span>
              <h2 class="panel-title">Puntualidad por Ruta</h2>
            </div>
            <div style="display:flex; gap:12px; font-size:11px; font-weight:600;">
              <span><span style="display:inline-block; width:10px; height:10px; border-radius:2px; background:var(--primary-container);"></span> ≥ 90% Meta</span>
              <span><span style="display:inline-block; width:10px; height:10px; border-radius:2px; background:var(--inverse-surface);"></span> &lt; 90% Atención</span>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:16px;">${barsHtml}</div>

          <div class="panel-footer-bar">
            <span style="display:flex; align-items:center; gap:6px; color:var(--on-surface); font-size:13px;">
              <span style="color:var(--primary); display:inline-flex;">${ICONS.info}</span>
              Línea base operativa: <strong class="tabular-nums">90.0%</strong>
            </span>
            <span class="tabular-nums">${dataset.routes.length} corredores activos</span>
          </div>
        </div>

        <div class="table-card col-span-7" style="padding:24px; gap:20px;">
          <div class="panel-header">
            <div>
              <span class="kicker-primary" style="font-size:11px;">Desglose operativo</span>
              <h2 class="panel-title">Resumen de Desempeño por Ruta</h2>
            </div>
            <span class="kpi-subtext tabular-nums">Actualizado: Hoy 14:30 hrs</span>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Ruta</th>
                  <th class="text-right">Unidades</th>
                  <th class="text-right">Pasajeros</th>
                  <th class="text-right">Retraso Prom.</th>
                  <th class="text-right">Puntualidad</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderAlertasView() {
  const { alerts, resolvedTodayBase } = state.data;
  const counts = {
    todas: alerts.filter((a) => a.category !== 'resueltas').length,
    criticas: alerts.filter((a) => a.category === 'criticas').length,
    retrasos: alerts.filter((a) => a.category === 'retrasos').length,
    desvios: alerts.filter((a) => a.category === 'desvios').length,
    resueltas: alerts.filter((a) => a.category === 'resueltas').length,
  };

  const filtered = alerts.filter((a) => {
    if (state.alerts.filter === 'todas') return a.category !== 'resueltas';
    return a.category === state.alerts.filter;
  });

  const alertsHtml = filtered.length
    ? filtered
        .map((a) => {
          let tone = 'tone-primary';
          let icon = ICONS.route;
          if (a.category === 'criticas') {
            tone = 'tone-error';
            icon = ICONS.alert;
          } else if (a.category === 'retrasos') {
            tone = 'tone-tertiary';
            icon = ICONS.clock;
          } else if (a.category === 'resueltas') {
            tone = 'tone-secondary';
            icon = ICONS.check;
          }
          const isResolved = a.category === 'resueltas';

          return `
            <article class="alert-card ${isResolved ? 'resolved' : ''}">
              <div class="alert-card-top">
                <div class="alert-card-lead">
                  <div class="alert-icon-wrap ${tone}">${icon}</div>
                  <div style="min-width:0;">
                    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:12px;">
                      <span class="status-chip ${tone}">${isResolved ? 'RESUELTA' : escapeHtml(a.badgeLabel)}</span>
                      <strong class="tabular-nums">${escapeHtml(a.unitId)}</strong>
                      <span style="color:var(--on-surface-variant);">· ${escapeHtml(a.routeLabel)}</span>
                      ${a.unread ? '<span style="color:var(--primary); font-weight:600;">· Nueva</span>' : ''}
                    </div>
                    <h2 style="margin:6px 0 4px; font-size:18px; line-height:26px;">${escapeHtml(a.title)}</h2>
                    <p style="margin:0; color:var(--on-surface-variant);">${escapeHtml(a.description)}</p>
                  </div>
                </div>
                <span class="kpi-subtext tabular-nums">${escapeHtml(a.timeAgo)}</span>
              </div>

              <div class="alert-card-footer">
                <div style="display:flex; gap:16px; font-size:12px; font-weight:600; color:var(--on-surface-variant);">
                  <span style="display:inline-flex; align-items:center; gap:5px;">${ICONS.user} ${escapeHtml(a.operator)}</span>
                  <span style="display:inline-flex; align-items:center; gap:5px;" class="tabular-nums">${ICONS.gauge} ${escapeHtml(a.speedLabel)}</span>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  ${
                    a.category !== 'desvios' && !isResolved
                      ? `<button type="button" class="${a.category === 'criticas' ? 'btn-danger' : 'btn-secondary'}" data-support-alert="${escapeHtml(a.id)}">${ICONS.headset} <span>Despachar Apoyo</span></button>`
                      : ''
                  }
                  <button type="button" class="btn-secondary" data-track-unit="${escapeHtml(a.unitId)}">${ICONS.map} <span>Ver en Mapa</span></button>
                  ${
                    !isResolved
                      ? `<button type="button" class="btn-soft-primary" data-resolve-alert="${escapeHtml(a.id)}">${ICONS.checkPlain} <span>Resolver</span></button>`
                      : ''
                  }
                </div>
              </div>
            </article>
          `;
        })
        .join('')
    : '<div class="panel-card" style="padding:40px; text-align:center;"><strong>Sin alertas en esta categoría</strong><p style="margin:4px 0 0; color:var(--on-surface-variant);">Las incidencias resueltas o filtradas aparecerán aquí cuando se reporten nuevos eventos.</p></div>';

  return `
    <div class="view-stack">
      <section class="section-header section-header-row">
        <div class="filter-pill-bar" role="tablist" aria-label="Filtrar alertas por categoría">
          <button type="button" class="filter-tab-btn ${state.alerts.filter === 'todas' ? 'active' : ''}" data-alert-filter="todas">Todas <span class="count-pill tabular-nums">${counts.todas}</span></button>
          <button type="button" class="filter-tab-btn ${state.alerts.filter === 'criticas' ? 'active' : ''}" data-alert-filter="criticas">Críticas <span class="count-pill tone-error tabular-nums">${counts.criticas}</span></button>
          <button type="button" class="filter-tab-btn ${state.alerts.filter === 'retrasos' ? 'active' : ''}" data-alert-filter="retrasos">Retrasos <span class="count-pill tone-tertiary tabular-nums">${counts.retrasos}</span></button>
          <button type="button" class="filter-tab-btn ${state.alerts.filter === 'desvios' ? 'active' : ''}" data-alert-filter="desvios">Desvíos <span class="count-pill tone-primary tabular-nums">${counts.desvios}</span></button>
          <button type="button" class="filter-tab-btn ${state.alerts.filter === 'resueltas' ? 'active' : ''}" data-alert-filter="resueltas">Resueltas ${counts.resueltas ? `<span class="count-pill tone-secondary tabular-nums">${counts.resueltas}</span>` : ''}</button>
        </div>

        <button type="button" class="btn-primary" id="btn-mark-all-read">
          ${ICONS.checkAll}
          <span>Marcar como Leídas</span>
        </button>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Alertas Críticas</span>
            <span class="kpi-icon-box tone-error">${ICONS.alert}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${counts.criticas}</span>
            <span class="status-chip tone-error">Atención inmediata</span>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Retrasos &gt;5 min</span>
            <span class="kpi-icon-box tone-tertiary">${ICONS.clock}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${counts.retrasos + 2}</span>
            <span class="status-chip tone-tertiary">Prom. +8 min</span>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Desvíos Activos</span>
            <span class="kpi-icon-box tone-primary">${ICONS.route}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${counts.desvios}</span>
            <span class="status-chip tone-primary">Ruta alterna</span>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-top">
            <span class="kpi-label">Resueltas Hoy</span>
            <span class="kpi-icon-box tone-secondary">${ICONS.check}</span>
          </div>
          <div class="kpi-bottom">
            <span class="kpi-value tabular-nums">${resolvedTodayBase + counts.resueltas}</span>
            <svg width="80" height="28" viewBox="0 0 80 28" fill="none" style="color:var(--primary);" aria-hidden="true">
              <polyline points="2,22 16,18 30,20 44,11 58,13 78,4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </section>

      <div class="split-grid-12">
        <section class="alert-list col-span-8" aria-label="Lista priorizada de alertas">
          ${alertsHtml}
        </section>

        <aside class="panel-card col-span-4" aria-label="Mapa de incidentes en Tuxpan">
          <div class="panel-header">
            <h3 class="panel-title" style="font-size:16px;">Corredor Tuxpan en Vivo</h3>
            <span class="status-chip tone-primary">EN LÍNEA</span>
          </div>

          <div class="corridor-preview-map" style="height:224px;">
            <img src="./assets/images/tuxpan_map_view.jpg" alt="Mapa de incidentes en Tuxpan" referrerpolicy="no-referrer" />
            <svg viewBox="0 0 800 540" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;" fill="none" aria-hidden="true">
              <circle cx="224" cy="350" r="14" fill="#ba1a1a" stroke="#ffffff" stroke-width="4" />
              <circle cx="512" cy="173" r="12" fill="#813100" stroke="#ffffff" stroke-width="4" />
              <circle cx="368" cy="248" r="12" fill="#1a5bce" stroke="#ffffff" stroke-width="4" />
            </svg>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            <div class="corridor-status-row">
              <span style="font-size:12px; font-weight:600;">Blvd. Jesús Reyes Heroles</span>
              <span class="status-chip tone-error">Cierre</span>
            </div>
            <div class="corridor-status-row">
              <span style="font-size:12px; font-weight:600;">Puente Tuxpan</span>
              <span class="status-chip tone-tertiary">Lento</span>
            </div>
            <div class="corridor-status-row">
              <span style="font-size:12px; font-weight:600;">Av. Benito Juárez</span>
              <span class="status-chip tone-primary">Desvío</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderView() {
  const root = document.getElementById('view-root');
  if (!root) return;

  if (state.activeView === 'monitoreo') {
    root.innerHTML = renderMonitoreoView();
    bindMonitoreoEvents();
  } else if (state.activeView === 'rutas') {
    root.innerHTML = renderRutasView();
    bindRutasEvents();
  } else if (state.activeView === 'unidades') {
    root.innerHTML = renderUnidadesView();
    bindUnidadesEvents();
  } else if (state.activeView === 'reportes') {
    root.innerHTML = renderReportesView();
    bindReportesEvents();
  } else if (state.activeView === 'alertas') {
    root.innerHTML = renderAlertasView();
    bindAlertasEvents();
  }
}

function bindMonitoreoEvents() {
  document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
    state.live.zoom = Math.min(1.4, Number((state.live.zoom + 0.12).toFixed(2)));
    renderView();
  });

  document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
    state.live.zoom = Math.max(1, Number((state.live.zoom - 0.12).toFixed(2)));
    renderView();
  });

  document.getElementById('btn-center-map')?.addEventListener('click', () => {
    state.live.zoom = 1;
    state.live.selectedMarkerId = null;
    state.live.mapToast = 'Mapa centrado en Tuxpan Centro';
    clearTimeout(state.mapToastTimer);
    state.mapToastTimer = setTimeout(() => {
      state.live.mapToast = null;
      if (state.activeView === 'monitoreo') renderView();
    }, 2200);
    renderView();
  });

  document.querySelectorAll('[data-marker-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-marker-unit');
      state.live.selectedMarkerId = state.live.selectedMarkerId === id ? null : id;
      renderView();
    });
  });

  document.querySelectorAll('[data-side-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.live.sideFilter = btn.getAttribute('data-side-filter');
      renderView();
    });
  });

  document.querySelectorAll('[data-focus-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.live.selectedMarkerId = btn.getAttribute('data-focus-unit');
      state.live.zoom = 1.18;
      renderView();
    });
  });

  document.querySelectorAll('[data-inspect-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-inspect-unit');
      const unit = state.data.units.find((u) => u.id === id);
      if (unit) openModal({ type: 'unit-detail', unit });
    });
  });

  document.querySelectorAll('[data-open-dispatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-dispatch') || null;
      openModal({ type: 'dispatch', unitId: id });
    });
  });
}

function bindRutasEvents() {
  const searchInput = document.getElementById('route-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.routes.search = e.target.value;
      renderView();
      const restored = document.getElementById('route-search-input');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });
  }

  document.querySelectorAll('[data-route-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.routes.filter = btn.getAttribute('data-route-filter');
      renderView();
    });
  });

  document.getElementById('btn-routes-new')?.addEventListener('click', () => {
    openModal({ type: 'new-route' });
  });

  document.querySelectorAll('[data-select-route]').forEach((row) => {
    row.addEventListener('click', () => {
      state.routes.selectedId = row.getAttribute('data-select-route');
      renderView();
    });
  });

  document.querySelectorAll('[data-edit-route]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-edit-route');
      const route = state.data.routes.find((r) => r.id === id);
      if (route) openModal({ type: 'edit-route', route });
    });
  });
}

function bindUnidadesEvents() {
  document.getElementById('btn-register-unit')?.addEventListener('click', () => {
    openModal({ type: 'register-unit' });
  });

  document.querySelectorAll('[data-unit-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.units.filter = btn.getAttribute('data-unit-filter');
      renderView();
    });
  });

  document.querySelectorAll('[data-track-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      focusUnitOnMap(btn.getAttribute('data-track-unit'));
    });
  });

  document.querySelectorAll('[data-open-dispatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal({ type: 'dispatch', unitId: btn.getAttribute('data-open-dispatch') });
    });
  });
}

function bindReportesEvents() {
  document.querySelectorAll('[data-report-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.reports.range = btn.getAttribute('data-report-range');
      renderView();
    });
  });

  document.getElementById('btn-export-csv')?.addEventListener('click', () => {
    const range = state.reports.range;
    if (state.phpEnabled) {
      window.location.href = `./api/export_csv.php?range=${encodeURIComponent(range)}`;
      showToast('Descargando reporte CSV desde PHP...');
      return;
    }

    const dataset = state.data.reports[range];
    if (!dataset) return;
    const headers = ['Código', 'Ruta', 'Corredor', 'Unidades', 'Pasajeros', 'Retraso Promedio (min)', 'Puntualidad (%)', 'Estado'];
    const rows = dataset.routes.map((r) => [
      r.code,
      r.name,
      r.corridor,
      r.units,
      r.passengers,
      r.avgDelayMin,
      r.punctualityPct,
      r.statusLabel,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rutafacil_reporte_${range}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Reporte CSV descargado.');
  });
}

function bindAlertasEvents() {
  document.querySelectorAll('[data-alert-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.alerts.filter = btn.getAttribute('data-alert-filter');
      renderView();
    });
  });

  document.getElementById('btn-mark-all-read')?.addEventListener('click', async () => {
    state.data.alerts = state.data.alerts.map((a) => ({ ...a, unread: false }));
    await mutateBackend('mark_alerts_read', {});
    saveLocalFallback();
    renderApp();
    showToast('Todas las alertas han sido marcadas como leídas.');
  });

  document.querySelectorAll('[data-support-alert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-support-alert');
      const alert = state.data.alerts.find((a) => a.id === id);
      if (alert) {
        showToast(`Apoyo de tránsito notificado para ${alert.unitId} en ${alert.locationLabel}.`);
      }
    });
  });

  document.querySelectorAll('[data-track-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      focusUnitOnMap(btn.getAttribute('data-track-unit'));
    });
  });

  document.querySelectorAll('[data-resolve-alert]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-resolve-alert');
      state.data.alerts = state.data.alerts.map((a) =>
        a.id === id ? { ...a, category: 'resueltas', unread: false } : a
      );
      await mutateBackend('resolve_alert', { alertId: id });
      saveLocalFallback();
      renderApp();
      showToast('Alerta marcada como resuelta.');
    });
  });
}

function openModal(modalConfig) {
  state.modal = modalConfig;
  renderModal();
}

function closeModal() {
  state.modal = null;
  renderModal();
}

function renderModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  if (!state.modal) {
    root.innerHTML = '';
    return;
  }

  const m = state.modal;
  let cardHtml = '';

  if (m.type === 'new-route') {
    cardHtml = `
      <div class="panel-header">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="kpi-icon-box tone-primary">${ICONS.route}</span>
          <h2 class="panel-title">Nueva Ruta Urbana</h2>
        </div>
        <button type="button" class="btn-secondary" style="width:36px; height:36px; padding:0;" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form class="modal-form" id="form-new-route">
        <div class="field-group">
          <label class="field-label" for="m-route-name">Nombre de ruta</label>
          <input id="m-route-name" class="field-input" required placeholder="Ej. Ruta 08 Tampamachoco" />
        </div>
        <div class="field-group">
          <label class="field-label" for="m-route-endpoints">Corredor (Origen → Destino)</label>
          <input id="m-route-endpoints" class="field-input" required placeholder="Ej. Mercado Municipal → Zona Portuaria" />
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="field-group">
            <label class="field-label" for="m-route-units">Unidades asignadas</label>
            <input id="m-route-units" type="number" min="1" max="20" value="5" class="field-input tabular-nums" />
          </div>
          <div class="field-group">
            <label class="field-label" for="m-route-interval">Intervalo (min)</label>
            <input id="m-route-interval" type="number" min="2" max="45" value="8" class="field-input tabular-nums" />
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn-primary">Crear Ruta</button>
        </div>
      </form>
    `;
  } else if (m.type === 'edit-route') {
    const r = m.route;
    cardHtml = `
      <div class="panel-header">
        <div>
          <span class="kicker-primary" style="font-size:11px;">Configuración de Corredor</span>
          <h2 class="panel-title">${escapeHtml(r.name)}</h2>
        </div>
        <button type="button" class="btn-secondary" style="width:36px; height:36px; padding:0;" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form class="modal-form" id="form-edit-route">
        <div class="field-group">
          <label class="field-label" for="m-edit-status">Estado de operación</label>
          <select id="m-edit-status" class="field-input">
            <option value="normal" ${r.status === 'normal' ? 'selected' : ''}>Operación Normal</option>
            <option value="desvio" ${r.status === 'desvio' ? 'selected' : ''}>Desvío Activo</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="m-edit-interval">Intervalo objetivo (min)</label>
          <input id="m-edit-interval" type="number" min="2" max="45" value="${r.intervalMinutes}" class="field-input tabular-nums" />
        </div>
        <div class="field-group">
          <label class="field-label" for="m-edit-note">Nota de desvío (si aplica)</label>
          <input id="m-edit-note" value="${escapeHtml(r.detourNote ?? '')}" placeholder="Ej. Obra vial en Av. Juárez" class="field-input" />
        </div>
        <div class="modal-actions" style="justify-content:space-between;">
          <button type="button" class="btn-soft-primary" id="btn-edit-view-map">${ICONS.map} Ver en Mapa</button>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-secondary" data-close-modal>Cancelar</button>
            <button type="submit" class="btn-primary">Guardar</button>
          </div>
        </div>
      </form>
    `;
  } else if (m.type === 'register-unit') {
    const routeOptions = state.data.routes
      .map((r) => `<option value="${escapeHtml(r.name)}">${escapeHtml(r.name)}</option>`)
      .join('');
    cardHtml = `
      <div class="panel-header">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="kpi-icon-box tone-primary">${ICONS.bus}</span>
          <h2 class="panel-title">Registrar Nueva Unidad</h2>
        </div>
        <button type="button" class="btn-secondary" style="width:36px; height:36px; padding:0;" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form class="modal-form" id="form-register-unit">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="field-group">
            <label class="field-label" for="m-unit-num">Número económico</label>
            <input id="m-unit-num" required placeholder="Ej. 502" class="field-input tabular-nums" />
          </div>
          <div class="field-group">
            <label class="field-label" for="m-unit-plate">Placa estatal</label>
            <input id="m-unit-plate" required value="A-710-VER" class="field-input tabular-nums" />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label" for="m-unit-op">Operador asignado</label>
          <input id="m-unit-op" required placeholder="Nombre completo del operador" class="field-input" />
        </div>
        <div class="field-group">
          <label class="field-label" for="m-unit-route">Ruta inicial</label>
          <select id="m-unit-route" class="field-input">${routeOptions}</select>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn-primary">Registrar Unidad</button>
        </div>
      </form>
    `;
  } else if (m.type === 'dispatch') {
    const unitOptions = state.data.units
      .map(
        (u) =>
          `<option value="${escapeHtml(u.id)}" ${m.unitId === u.id ? 'selected' : ''}>${escapeHtml(u.id)} — ${escapeHtml(u.operator)}</option>`
      )
      .join('');
    const routeOptions = state.data.routes
      .map((r) => `<option value="${escapeHtml(r.name)}">${escapeHtml(r.name)}</option>`)
      .join('');
    cardHtml = `
      <div class="panel-header">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="kpi-icon-box tone-primary">${ICONS.send}</span>
          <h2 class="panel-title">Despachar Unidad</h2>
        </div>
        <button type="button" class="btn-secondary" style="width:36px; height:36px; padding:0;" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <form class="modal-form" id="form-dispatch-unit">
        <div class="field-group">
          <label class="field-label" for="m-dispatch-unit">Unidad a despachar</label>
          <select id="m-dispatch-unit" class="field-input">${unitOptions}</select>
        </div>
        <div class="field-group">
          <label class="field-label" for="m-dispatch-route">Corredor asignado (Tuxpan)</label>
          <select id="m-dispatch-route" class="field-input">${routeOptions}</select>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-secondary" data-close-modal>Cancelar</button>
          <button type="submit" class="btn-primary">Confirmar Despacho</button>
        </div>
      </form>
    `;
  } else if (m.type === 'unit-detail') {
    const u = m.unit;
    cardHtml = `
      <div class="panel-header">
        <div>
          <span class="kicker-primary" style="font-size:11px;">Telemetría · Placa ${escapeHtml(u.plate)}</span>
          <h2 class="panel-title tabular-nums">${escapeHtml(u.id)}</h2>
        </div>
        <button type="button" class="btn-secondary" style="width:36px; height:36px; padding:0;" data-close-modal aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <div class="mini-stats-grid">
        <div class="mini-stat-box">
          <div class="kpi-subtext">Operador</div>
          <div style="font-weight:600; margin-top:2px;">${escapeHtml(u.operator)}</div>
          <div style="font-size:11px; color:var(--on-surface-variant);">${escapeHtml(u.shift)}</div>
        </div>
        <div class="mini-stat-box">
          <div class="kpi-subtext">Velocidad / GPS</div>
          <div style="font-weight:700; font-size:16px; margin-top:2px;" class="tabular-nums">${u.speedKmh !== null ? `${u.speedKmh} km/h` : '-- km/h'}</div>
          <div style="font-size:11px; color:var(--on-surface-variant);">${escapeHtml(u.lastGps)}</div>
        </div>
        <div class="mini-stat-box">
          <div class="kpi-subtext">Ruta Actual</div>
          <div style="font-weight:600; margin-top:2px;">${escapeHtml(u.routeName)}</div>
          <div style="font-size:11px; color:var(--on-surface-variant);">${escapeHtml(u.corridor)}</div>
        </div>
        <div class="mini-stat-box">
          <div class="kpi-subtext">Aforo Estimado</div>
          <div style="font-weight:700; font-size:16px; margin-top:2px;" class="tabular-nums">${u.passengers ?? 0} pasajeros</div>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-secondary" data-close-modal>Cerrar</button>
        <button type="button" class="btn-primary" id="btn-detail-dispatch">${ICONS.send} Reasignar / Despachar</button>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-card" role="dialog" aria-modal="true">
        ${cardHtml}
      </div>
    </div>
  `;

  root.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });

  document.getElementById('form-new-route')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('m-route-name').value.trim();
    const endpoints = document.getElementById('m-route-endpoints').value.trim();
    const activeUnits = Math.max(1, parseInt(document.getElementById('m-route-units').value, 10) || 4);
    const intervalMinutes = Math.max(2, parseInt(document.getElementById('m-route-interval').value, 10) || 8);
    if (!name || !endpoints) return;

    const newRoute = {
      id: `r-${Date.now()}`,
      shortcutIndex: state.data.routes.length + 1,
      name,
      endpoints,
      status: 'normal',
      activeUnits,
      intervalMinutes,
      svgPath: 'M 100 350 Q 290 250 470 220 T 680 150',
    };
    state.data.routes.push(newRoute);
    await mutateBackend('create_route', { name, endpoints, activeUnits, intervalMinutes });
    saveLocalFallback();
    state.routes.selectedId = newRoute.id;
    state.activeView = 'rutas';
    closeModal();
    renderApp();
    showToast(`Ruta "${name}" creada y agregada al directorio operativo.`);
  });

  document.getElementById('form-edit-route')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('m-edit-status').value === 'desvio' ? 'desvio' : 'normal';
    const intervalMinutes = Math.max(2, parseInt(document.getElementById('m-edit-interval').value, 10) || 8);
    const detourNote = document.getElementById('m-edit-note').value.trim();
    const id = state.modal.route.id;

    state.data.routes = state.data.routes.map((r) =>
      r.id === id
        ? {
            ...r,
            status,
            intervalMinutes,
            detourNote: status === 'desvio' ? detourNote || 'Desvío operativo activo' : undefined,
          }
        : r
    );
    await mutateBackend('update_route', { id, status, intervalMinutes, detourNote });
    saveLocalFallback();
    closeModal();
    renderApp();
    showToast('Configuración de corredor actualizada.');
  });

  document.getElementById('btn-edit-view-map')?.addEventListener('click', () => {
    closeModal();
    state.activeView = 'monitoreo';
    renderApp();
  });

  document.getElementById('form-register-unit')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const economicRaw = document.getElementById('m-unit-num').value.trim();
    const plate = document.getElementById('m-unit-plate').value.trim() || 'A-000-VER';
    const operator = document.getElementById('m-unit-op').value.trim();
    const routeName = document.getElementById('m-unit-route').value;
    if (!economicRaw || !operator) return;

    const cleanNum = economicRaw.replace(/^U-/i, '');
    const newUnit = {
      id: `U-${cleanNum}`,
      economicNumber: cleanNum,
      plate,
      operator,
      shift: 'Turno Matutino',
      routeName,
      corridor: 'Terminal Centro Tuxpan',
      speedKmh: 38,
      lastGps: 'Hace 5 seg',
      status: 'en-ruta',
      passengers: 12,
      mapPosition: { x: 52, y: 40 },
    };
    state.data.units.unshift(newUnit);
    await mutateBackend('register_unit', { economicNumber: cleanNum, plate, operator, routeName });
    saveLocalFallback();
    closeModal();
    renderApp();
    showToast(`Unidad ${newUnit.id} registrada e incorporada a ${routeName}.`);
  });

  document.getElementById('form-dispatch-unit')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const unitId = document.getElementById('m-dispatch-unit').value;
    const routeName = document.getElementById('m-dispatch-route').value;
    state.data.units = state.data.units.map((u) =>
      u.id === unitId
        ? {
            ...u,
            routeName,
            status: 'en-ruta',
            speedKmh: u.speedKmh && u.speedKmh > 0 ? u.speedKmh : 35,
            lastGps: 'Hace 2 seg',
          }
        : u
    );
    await mutateBackend('dispatch_unit', { unitId, routeName });
    saveLocalFallback();
    closeModal();
    renderApp();
    showToast(`Orden de despacho enviada a ${unitId} hacia ${routeName}.`);
  });

  document.getElementById('btn-detail-dispatch')?.addEventListener('click', () => {
    const unitId = state.modal.unit.id;
    openModal({ type: 'dispatch', unitId });
  });
}

function setupGlobalSearch() {
  const input = document.getElementById('global-search-input');
  const dropdown = document.getElementById('search-dropdown');
  const container = document.getElementById('search-container');
  if (!input || !dropdown || !container) return;

  function updateDropdown() {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      dropdown.classList.add('hidden');
      dropdown.innerHTML = '';
      return;
    }

    const matchedUnits = state.data.units
      .filter(
        (u) =>
          u.id.toLowerCase().includes(q) ||
          u.operator.toLowerCase().includes(q) ||
          u.routeName.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const matchedRoutes = state.data.routes
      .filter((r) => r.name.toLowerCase().includes(q) || r.endpoints.toLowerCase().includes(q))
      .slice(0, 3);

    const matchedAlerts = state.data.alerts
      .filter((a) => a.title.toLowerCase().includes(q) || a.unitId.toLowerCase().includes(q))
      .slice(0, 3);

    if (!matchedUnits.length && !matchedRoutes.length && !matchedAlerts.length) {
      dropdown.innerHTML = `<div class="search-empty">Sin coincidencias para "${escapeHtml(input.value)}"</div>`;
      dropdown.classList.remove('hidden');
      return;
    }

    const html = [
      ...matchedUnits.map(
        (u) => `
          <button type="button" class="search-result-btn" data-jump-unit="${escapeHtml(u.id)}">
            <span style="display:flex; align-items:center; gap:8px; min-width:0;">
              <span style="color:var(--primary); display:inline-flex;">${ICONS.bus}</span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><strong>${escapeHtml(u.id)}</strong> · ${escapeHtml(u.operator)}</span>
            </span>
            <span style="font-size:11px; color:var(--on-surface-variant);">${escapeHtml(u.routeName)}</span>
          </button>
        `
      ),
      ...matchedRoutes.map(
        (r) => `
          <button type="button" class="search-result-btn" data-jump-route="${escapeHtml(r.id)}">
            <span style="display:flex; align-items:center; gap:8px; min-width:0;">
              <span style="color:var(--primary); display:inline-flex;">${ICONS.route}</span>
              <span style="font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(r.name)}</span>
            </span>
            <span style="font-size:11px; color:var(--on-surface-variant);">${r.activeUnits} unidades</span>
          </button>
        `
      ),
      ...matchedAlerts.map(
        (a) => `
          <button type="button" class="search-result-btn" data-jump-alerts="1">
            <span style="display:flex; align-items:center; gap:8px; min-width:0;">
              <span style="color:var(--error); display:inline-flex;">${ICONS.bell}</span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(a.title)}</span>
            </span>
            <span style="font-size:11px; color:var(--error); font-weight:600;">${escapeHtml(a.badgeLabel)}</span>
          </button>
        `
      ),
    ].join('');

    dropdown.innerHTML = html;
    dropdown.classList.remove('hidden');

    dropdown.querySelectorAll('[data-jump-unit]').forEach((b) => {
      b.addEventListener('click', () => {
        input.value = '';
        dropdown.classList.add('hidden');
        focusUnitOnMap(b.getAttribute('data-jump-unit'));
      });
    });

    dropdown.querySelectorAll('[data-jump-route]').forEach((b) => {
      b.addEventListener('click', () => {
        input.value = '';
        dropdown.classList.add('hidden');
        state.routes.selectedId = b.getAttribute('data-jump-route');
        state.activeView = 'rutas';
        renderApp();
      });
    });

    dropdown.querySelectorAll('[data-jump-alerts]').forEach((b) => {
      b.addEventListener('click', () => {
        input.value = '';
        dropdown.classList.add('hidden');
        state.activeView = 'alertas';
        renderApp();
      });
    });
  }

  input.addEventListener('input', updateDropdown);
  input.addEventListener('focus', updateDropdown);
  document.addEventListener('mousedown', (e) => {
    if (!container.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });
}

function setupGlobalShortcuts() {
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('global-search-input')?.focus();
      return;
    }

    if (e.key === 'Escape') {
      closeModal();
      document.getElementById('search-dropdown')?.classList.add('hidden');
      return;
    }

    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (state.activeView === 'rutas' && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const target = state.data.routes[idx];
      if (target) {
        state.routes.selectedId = target.id;
        renderView();
      }
      return;
    }

    const viewMap = {
      1: 'monitoreo',
      2: 'rutas',
      3: 'unidades',
      4: 'reportes',
      5: 'alertas',
    };
    if (viewMap[e.key]) {
      e.preventDefault();
      state.activeView = viewMap[e.key];
      renderApp();
      return;
    }

    if (state.activeView === 'monitoreo') {
      if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        document.getElementById('btn-center-map')?.click();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        state.live.sideFilter = state.live.sideFilter === 'alert' ? 'all' : 'alert';
        renderView();
      }
    } else if (state.activeView === 'rutas') {
      if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        document.getElementById('route-search-input')?.focus();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        openModal({ type: 'new-route' });
      }
    }
  });
}

function renderApp() {
  renderSidebar();
  renderView();
}

async function init() {
  document.getElementById('btn-open-mobile')?.addEventListener('click', openMobileMenu);
  document.getElementById('btn-close-mobile')?.addEventListener('click', closeMobileMenu);
  document.getElementById('mobile-backdrop')?.addEventListener('click', closeMobileMenu);
  document.getElementById('btn-header-new-route')?.addEventListener('click', () => {
    openModal({ type: 'new-route' });
  });

  setupGlobalSearch();
  setupGlobalShortcuts();

  await loadInitialData();
  renderApp();

  setInterval(() => {
    state.live.secondsAgo = state.live.secondsAgo >= 12 ? 2 : state.live.secondsAgo + 2;
    const el = document.getElementById('live-seconds-ago');
    if (el) el.textContent = `Hace ${state.live.secondsAgo} seg`;
  }, 2000);
}

init();
