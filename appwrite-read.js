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

    const predictionRows = await getTableRows('voorspellingen');
    if (predictionRows.length !== 10) throw new Error('Aantal voorspellingen wijkt af');
    const participants = predictionRows.map(row => ({name: row.deelnemer, choices: JSON.parse(row.keuzes)}));
    if (new Set(participants.map(p => p.name)).size !== 10 || participants.some(p =>
      !localNames.has(p.name) || !Array.isArray(p.choices) || p.choices.length !== 26 ||
      p.choices.some(c => typeof c.label !== 'string' || typeof c.value !== 'string')))
      throw new Error('Voorspellingen zijn onvolledig');

    const scoreRows = await getTableRows('klassement');
    if (scoreRows.length !== 10) throw new Error('Aantal klassementregels wijkt af');
    const requiredParts = Object.keys(BBQ_DATA.ranking[0].parts);
    const ranking = scoreRows.map(row => ({
      name: row.deelnemer,
      position: row.positie,
      points: row.punten,
      parts: JSON.parse(row.puntenverdeling)
    }));
    if (new Set(ranking.map(r => r.name)).size !== 10 ||
        new Set(ranking.map(r => r.position)).size !== 10 ||
        ranking.some(r => !localNames.has(r.name) || !Number.isInteger(r.position) || r.position < 1 || r.position > 10 ||
          !Number.isInteger(r.points) || r.points < 0 || r.points > 10000 ||
          !r.parts || Array.isArray(r.parts) ||
          Object.keys(r.parts).length !== requiredParts.length ||
          requiredParts.some(k => !Number.isInteger(r.parts[k]) || r.parts[k] < 0) ||
          requiredParts.reduce((sum, k) => sum + r.parts[k], 0) !== r.points))
      throw new Error('Klassement is onvolledig of inconsistent');

    // Commit only after all three tables pass validation.
    ranking.sort((a,b) => a.position - b.position);
    BBQ_DATA.participants = participants;
    BBQ_DATA.ranking = ranking;
    if (typeof window.refreshBBQRanking === 'function') window.refreshBBQRanking();
    status.textContent = '✓ Appwrite verbonden · 10 deelnemers, 260 voorspellingen en klassement geladen · stand 14 december 2026';
    status.dataset.state = 'ok';
  }
  readRows().catch(error => {
    const reason = error.name === 'AbortError' ? 'time-out' :
      /HTTP 401|HTTP 403/.test(error.message) ? 'geen leesrechten' :
      /HTTP 404/.test(error.message) ? 'database of tabel niet gevonden' :
      /Failed to fetch|NetworkError|Load failed/i.test(error.message) ? 'netwerk of platforminstellingen' :
      error.message;
    status.textContent = `Appwrite niet bevestigd (${reason}). Voorspellingen en klassement uit de lokale momentopname blijven beschikbaar.`;
    status.dataset.state = 'fallback';
  }).finally(() => clearTimeout(timeout));
})();
