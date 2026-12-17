/* Alleen-lezen verbinding. Geen geheimen of schrijfacties in de browser. */
(() => {
  'use strict';
  const endpoint = 'https://fra.cloud.appwrite.io/v1';
  const projectId = '6b243d1e001878d5df19';
  const databaseId = '6b243e500029b6172c08';
  const tableId = 'deelnemers';
  const status = document.getElementById('db-status');
  if (!status) return;
  const localNames = new Set(BBQ_DATA.participants.map(p => p.name));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  async function readRows() {
    const path = `/tablesdb/${encodeURIComponent(databaseId)}/tables/${encodeURIComponent(tableId)}/rows`;
    const response = await fetch(endpoint + path, {
      method: 'GET',
      headers: { 'X-Appwrite-Project': projectId, 'Accept': 'application/json' },
      signal: controller.signal,
      cache: 'no-store'
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    if (!result || !Array.isArray(result.rows)) throw new Error('Onverwacht antwoord');
    const names = result.rows.map(row => row.naam).filter(n => typeof n === 'string' && n.trim());
    if (names.length !== 10 || new Set(names).size !== 10) throw new Error('Aantal deelnemers wijkt af');
    const missing = names.filter(name => !localNames.has(name));
    if (missing.length) throw new Error('Deelnemers verschillen van Excel');
    status.textContent = '✓ Appwrite verbonden · 10 deelnemers gecontroleerd · scores uit Excel (14 december 2026)';
    status.dataset.state = 'ok';
  }
  readRows().catch(error => {
    const reason = error.name === 'AbortError' ? 'time-out' :
      /HTTP 401|HTTP 403/.test(error.message) ? 'geen leesrechten' :
      /HTTP 404/.test(error.message) ? 'database of tabel niet gevonden' :
      /Failed to fetch|NetworkError|Load failed/i.test(error.message) ? 'netwerk of platforminstellingen' :
      error.message;
    status.textContent = `Appwrite niet bevestigd (${reason}). Klassement uit Excel blijft beschikbaar.`;
    status.dataset.state = 'fallback';
  }).finally(() => clearTimeout(timeout));
})();
