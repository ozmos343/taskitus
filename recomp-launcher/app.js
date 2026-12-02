// Recomp Vault - Vanilla Web Catalog Controller
(() => {
  'use strict';

  let catalog = null;
  let activeSystemFilter = 'all';
  let activePortFilter = 'all';
  let searchQuery = '';

  const elements = {
    gamesGrid: document.getElementById('games-grid'),
    emptyState: document.getElementById('empty-state'),
    resultsCount: document.getElementById('results-count'),
    statusPill: document.getElementById('status-pill'),
    catalogStatus: document.getElementById('catalog-status'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search'),
    systemFilters: document.getElementById('system-filters'),
    portFilters: document.getElementById('port-filters'),
    resetFiltersBtn: document.getElementById('reset-filters-btn')
  };

  function formatBytes(bytes) {
    if (!bytes || isNaN(bytes)) return '';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function formatDate(isoStr) {
    if (!isoStr) return '';
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return isoStr;
    }
  }

  async function loadCatalog() {
    try {
      elements.catalogStatus.textContent = 'Fetching catalog...';
      const res = await fetch('./catalog.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      
      catalog = await res.json();
      
      const count = catalog.games ? catalog.games.length : 0;
      elements.catalogStatus.textContent = `${count} Titles Indexed`;
      
      render();
    } catch (err) {
      console.error('Failed to load catalog.json:', err);
      elements.catalogStatus.textContent = 'Offline / Error loading';
      elements.gamesGrid.innerHTML = `
        <div class="empty-state">
          <h3>Failed to load catalog</h3>
          <p>Unable to retrieve ./catalog.json. Make sure the indexer has run and generated catalog.json.</p>
        </div>
      `;
    }
  }

  function getFilteredGames() {
    if (!catalog || !catalog.games) return [];

    const q = searchQuery.trim().toLowerCase();

    return catalog.games.filter(game => {
      // System filter
      if (activeSystemFilter !== 'all') {
        if (game.source_system.toUpperCase() !== activeSystemFilter.toUpperCase()) {
          return false;
        }
      }

      // Port type filter
      if (activePortFilter !== 'all') {
        if (game.port_type.toLowerCase() !== activePortFilter.toLowerCase()) {
          return false;
        }
      }

      // Search query
      if (q) {
        const title = (game.title || '').toLowerCase();
        const id = (game.id || '').toLowerCase();
        const system = (game.source_system || '').toLowerCase();
        const port = (game.port_type || '').toLowerCase();
        const tags = (game.tags || []).join(' ').toLowerCase();
        const instructions = (game.asset_instructions || '').toLowerCase();

        const match = title.includes(q) || 
                      id.includes(q) || 
                      system.includes(q) || 
                      port.includes(q) || 
                      tags.includes(q) || 
                      instructions.includes(q);

        if (!match) return false;
      }

      return true;
    });
  }

  function renderCard(game) {
    const sysClass = (game.source_system || '').toLowerCase();
    const winArtifact = game.artifacts?.['windows-x64'];
    const linuxArtifact = game.artifacts?.['linux-x64'];
    const dateFormatted = formatDate(game.published_at);

    // Save paths string
    const winSavePaths = game.save_paths?.windows ? game.save_paths.windows.join(', ') : 'Not specified';
    const linuxSavePaths = game.save_paths?.linux ? game.save_paths.linux.join(', ') : 'Not specified';

    return `
      <article class="game-card" data-game-id="${game.id}">
        <div class="card-top">
          <div class="card-tags">
            <span class="badge-system ${sysClass}">${escapeHtml(game.source_system)}</span>
            <span class="badge-port">${escapeHtml(game.port_type)}</span>
          </div>
          <span class="badge-version">${escapeHtml(game.latest_version)}</span>
        </div>

        <h2 class="card-title">${escapeHtml(game.title)}</h2>
        
        <a href="${escapeHtml(game.repo_url)}" class="card-author-link" target="_blank" rel="noopener">
          ${escapeHtml(game.repo_url.replace('https://github.com/', ''))} ↗
        </a>

        ${game.requires_user_assets ? `
          <div class="asset-notice">
            <strong>⚠ Asset Dump Required</strong>
            ${escapeHtml(game.asset_instructions || 'Requires valid user-provided game ROM / assets.')}
          </div>
        ` : ''}

        <div class="card-actions">
          <a href="recomp://install/${encodeURIComponent(game.id)}" class="btn-primary-action" title="Send command to local Recomp Launcher">
            <span>⚡ Install via Launcher</span>
          </a>

          <div class="action-row">
            ${winArtifact ? `
              <a href="${escapeHtml(winArtifact.url)}" class="btn-secondary" title="Download Windows release (${formatBytes(winArtifact.size)})" download>
                🪟 Win64 ${formatBytes(winArtifact.size) ? `(${formatBytes(winArtifact.size)})` : ''}
              </a>
            ` : ''}

            ${linuxArtifact ? `
              <a href="${escapeHtml(linuxArtifact.url)}" class="btn-secondary" title="Download Linux release (${formatBytes(linuxArtifact.size)})" download>
                🐧 Linux ${formatBytes(linuxArtifact.size) ? `(${formatBytes(linuxArtifact.size)})` : ''}
              </a>
            ` : ''}
          </div>

          <button class="card-details-toggle" type="button" aria-expanded="false">
            Inspect Architecture & Paths ▾
          </button>

          <div class="card-details-drawer">
            <div class="detail-row">
              <span class="detail-key">Internal ID:</span>
              <span class="detail-val"><code>${escapeHtml(game.id)}</code></span>
            </div>
            <div class="detail-row">
              <span class="detail-key">Release Date:</span>
              <span class="detail-val">${dateFormatted}</span>
            </div>
            <div class="detail-row">
              <span class="detail-key">Windows Executable:</span>
              <span class="detail-val"><code>${escapeHtml(winArtifact?.executable_relpath || 'N/A')}</code></span>
            </div>
            <div class="detail-row">
              <span class="detail-key">Windows Save Root:</span>
              <span class="detail-val"><code>${escapeHtml(winSavePaths)}</code></span>
            </div>
            <div class="detail-row">
              <span class="detail-key">Linux Save Root:</span>
              <span class="detail-val"><code>${escapeHtml(linuxSavePaths)}</code></span>
            </div>
            <div class="detail-row">
              <span class="detail-key">Tags:</span>
              <span class="detail-val">${(game.tags || []).map(t => `#${escapeHtml(t)}`).join(' ')}</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function render() {
    const filtered = getFilteredGames();
    elements.resultsCount.textContent = `Showing ${filtered.length} of ${catalog?.games?.length || 0} titles`;

    if (filtered.length === 0) {
      elements.gamesGrid.innerHTML = '';
      elements.emptyState.style.display = 'block';
      return;
    }

    elements.emptyState.style.display = 'none';
    elements.gamesGrid.innerHTML = filtered.map(renderCard).join('');

    // Attach accordion listeners
    const toggleButtons = elements.gamesGrid.querySelectorAll('.card-details-toggle');
    toggleButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const drawer = btn.nextElementSibling;
        const isOpen = drawer.classList.contains('open');
        if (isOpen) {
          drawer.classList.remove('open');
          btn.textContent = 'Inspect Architecture & Paths ▾';
          btn.setAttribute('aria-expanded', 'false');
        } else {
          drawer.classList.add('open');
          btn.textContent = 'Hide Details ▴';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // Event Listeners
  elements.searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    elements.clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    render();
  });

  elements.clearSearchBtn.addEventListener('click', () => {
    elements.searchInput.value = '';
    searchQuery = '';
    elements.clearSearchBtn.style.display = 'none';
    elements.searchInput.focus();
    render();
  });

  elements.systemFilters.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    elements.systemFilters.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeSystemFilter = pill.dataset.system;
    render();
  });

  elements.portFilters.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    elements.portFilters.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activePortFilter = pill.dataset.port;
    render();
  });

  elements.resetFiltersBtn.addEventListener('click', () => {
    searchQuery = '';
    activeSystemFilter = 'all';
    activePortFilter = 'all';
    elements.searchInput.value = '';
    elements.clearSearchBtn.style.display = 'none';
    elements.systemFilters.querySelectorAll('.pill').forEach(p => {
      p.classList.toggle('active', p.dataset.system === 'all');
    });
    elements.portFilters.querySelectorAll('.pill').forEach(p => {
      p.classList.toggle('active', p.dataset.port === 'all');
    });
    render();
  });

  // Init
  loadCatalog();
})();
