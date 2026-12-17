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
    async function getTableRows(table) {
      const path = `/tablesdb/${encodeURIComponent(databaseId)}/tables/${encodeURIComponent(table)}/rows`;
      const response = await fetch(endpoint + path, {
        method: 'GET',
        headers: { 'X-Appwrite-Project': projectId, 'Accept': 'application/json' },
        signal: controller.signal,
        cache: 'no-store'
      });
      if (!response.ok) throw new Error(`HTTP ${response.status} (${table})`);
      const result = await response.json();
      if (!result || !Array.isArray(result.rows)) throw new Error('Onverwacht antwoord');
      return result.rows;
    }
  async function readRows() {
      const people = await getTableRows(tableId);
      const names = people.map(row => row.naam).filter(n => typeof n === 'string' && n.trim());
      if (names.length !== 10 || new Set(names).size !== 10 || names.some(name => !localNames.has(name)))
        throw new Error('Deelnemers verschillen van Excel');
      const rows = await getTableRows('voorspellingen');
      if (rows.length !== 10) throw new Error('Aantal voorspellingen wijkt af');
      const parsed = rows.map(row => ({ name: row.deelnemer, choices: JSON.parse(row.keuzes) }));
      if (new Set(parsed.map(p => p.name)).size !== 10 || parsed.some(p => !localNames.has(p.name) || !Array.isArray(p.choices) || p.choices.length !== 26 || p.choices.some(c => typeof c.label !== 'string' || typeof c.value !== 'string')))
        throw new Error('Voorspellingen zijn onvolledig');
      // Replace only after complete validation; ranking and points remain from data.js.
      BBQ_DATA.participants = parsed;
      if (typeof window.refreshBBQParticipant === 'function') window.refreshBBQParticipant();
      status.textContent = '✓ Appwrite verbonden · 10 deelnemers en 260 voorspellingen geladen · scores uit Excel (14 december 2026)';
      status.dataset.state = 'ok';
    }
  readRows().catch(error => {
    const reason = error.name === 'AbortError' ? 'time-out' :
      /HTTP 401|HTTP 403/.test(error.message) ? 'geen leesrechten' :
      /HTTP 404/.test(error.message) ? 'database of tabel niet gevonden' :
      /Failed to fetch|NetworkError|Load failed/i.test(error.message) ? 'netwerk of platforminstellingen' :
      error.message;
    status.textContent = `Appwrite niet bevestigd (${reason}). Voorspellingen en klassement uit Excel blijven beschikbaar.`;
    status.dataset.state = 'fallback';
  }).finally(() => clearTimeout(timeout));
})();
