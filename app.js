/* GOLD QUANTUM ASTRA 999 - web app. No secrets in this file: it only reads the public API of your Worker. */
'use strict';
const DEFAULT_API = 'https://gold-quantum-astra-999.alongz311.workers.dev';   // optional: your Worker URL, e.g. 'https://gold-quantum-astra-999.YOURNAME.workers.dev'

// ------------------------------------------------------------------ language
const TEXT = {
  ms: { setupT: "Semakan setup", gradeW: "Gred", belowA: "BAWAH A", origScore: "Skor asal", passed: "Semakan lulus", final: "Gred akhir", why: "Sebab tidak lulus", allPass: "Semua semakan lulus", zoneN: "Zon terdekat", zoneX: "Zon batal jika tembus", chartOff: "Carta tidak dibuka dalam MT4", gradeNote: "Gred ialah klasifikasi kualiti, bukan kebarangkalian menang. Ia belum terbukti dan tidak menapis signal.", gGrade: "Gred setup", gProfile: "Profil", regimeS: "Keadaan", profT: "Setup {p}", notRec: "Tidak direkodkan", sysTitle: "Pusat sistem", tStatus: "STATUS", tEvents: "NOTIFIKASI", tErrors: "RALAT", momentum: "Momentum", volShort: "Volatiliti", strength: "BUY %", conflict: "Timeframe bercanggah: {l}", aligned: "Semua sejajar", noConf: "Tiada percanggahan", overall: "Keseluruhan", liqTitle: "Struktur dan kecairan", lastStr: "Struktur terakhir", lastSweep: "Sweep terakhir", eff: "Kecekapan gerakan", effN: {"side":"MENDATAR","norm":"NORMAL","dir":"BERARAH"}, atrR: "ATR semasa / biasa", spAtr: "Spread / ATR", rangeP: "Kedudukan dalam julat", sessTitle: "Sesi pasaran (waktu Malaysia)", warnFor: "Amaran {d}", noWarn: "Tiada amaran", warnNote: "Amaran ialah maklumat sahaja. Ujian sejarah tidak membuktikan ia boleh menapis signal, jadi ia tidak mengubah signal.", mt4: "MT4 ke broker", bridge: "EA Bridge", api: "API", dbs: "Database Supabase", priceF: "Harga", lastSig: "Signal terakhir", lastRes: "Keputusan terakhir", lastTx: "Penghantaran terakhir", queue: "Barisan menunggu", err24: "Ralat API (24 jam)", dup24: "Signal pendua ditolak (24 jam)", key401: "Cubaan dengan key salah (24 jam)", unset: "Signal tamat tanpa keputusan", ago: "{t} lalu", never: "belum ada", noEvents: "Belum ada notifikasi", noEventsMsg: "Signal baharu, TP, SL dan BE akan disenaraikan di sini.", noErrors: "Tiada ralat direkodkan", noErrorsMsg: "Ralat aplikasi pada peranti ini akan disenaraikan di sini.", clear: "Kosongkan", oldApi: "Pelayan belum dinaik taraf. Sebahagian status belum tersedia.", upd: "Dikemas kini setiap 10 saat.", insTitle: "Risikan prestasi", few: "Hanya {n} signal selesai. Sekurang-kurangnya {m} diperlukan sebelum membuat kesimpulan.", expP: "Expectancy", expR: "Expectancy (R)", ci: "Julat 95%", runW: "Menang berturut", runL: "Kalah berturut", hold: "Purata tempoh", freq: "Signal sehari", noTp: "Tiada TP", reach: "Tahap TP dicapai", gSession: "Sesi", gRegime: "Keadaan pasaran", gSpread: "Spread (point)", gChecks: "Amaran", gWarning: "Jenis amaran", price: "Sekarang", settings: 'Tetapan', session: 'Sesi', calcTitle: 'Kalkulator saiz lot', useSignal: 'Guna signal semasa', balance: 'Baki akaun', riskPct: 'Risiko (%)', leverage: 'Leverage 1:', manualLot: 'Lot manual (pilihan)', autoLot: 'Kosong = kira automatik', pipCalc: 'Kalkulator pip', specTitle: 'Spesifikasi kontrak broker', contract: 'Saiz kontrak', more: 'Lihat lagi', from: 'Dari', to: 'Hingga', pipsDay: 'Pips sehari', history: 'Sejarah signal',
    disclaimer: 'Signal sahaja, tiada trade dibuka secara automatik. Skor kualiti ialah skor confluence strategi, bukan kebarangkalian menang. Dagangan emas berisiko tinggi dan prestasi lalu tidak menjamin keputusan akan datang.',
    apiUrl: 'URL API (Cloudflare Worker)', accessCode: 'Kod akses (jika ditetapkan)', saveTest: 'Simpan dan uji', notif: 'Notifikasi pelayar', notifNote: 'Notifikasi dihantar semasa aplikasi terbuka, termasuk di latar belakang. Untuk notifikasi apabila aplikasi ditutup, guna push MT4.',
    live: 'LIVE', delayed: 'TIADA TICK', bridgeOff: 'BRIDGE OFFLINE', offline: 'OFFLINE', notConn: 'BELUM SAMBUNG', apiErr: 'RALAT API', errBanner: 'Server tidak dapat dihubungi. Data terakhir pada {t} dipaparkan.', offBanner: 'Tiada internet. Data terakhir pada {t} dipaparkan.', loading: 'Memuatkan',
    needApi: 'API belum disambung', needApiMsg: 'Masukkan URL Worker anda dalam Tetapan. Tiada harga rekaan dipaparkan.', openSet: 'Buka tetapan', retry: 'Cuba lagi', errTitle: 'Data tidak dapat dimuatkan', errOff: 'Anda sedang offline.', errAuth: 'Kod akses salah atau diperlukan.', errRate: 'Terlalu banyak permintaan. Cuba sebentar lagi.', errSrv: 'Server tidak dapat dihubungi. Aplikasi akan cuba semula.',
    noCandles: 'Belum ada candle', noCandlesMsg: 'Candle akan muncul selepas EA Bridge MT4 mula menghantar data.', trend: 'Trend', structure: 'Struktur', regime: 'Keadaan pasaran', vol: 'Volatiliti', decision: 'Keputusan', scores: 'Skor BUY / SELL', support: 'Support', resistance: 'Resistance', intel: 'Analisis pasaran', noState: 'Pasang indicator pada carta {tf} dalam MT4 untuk melihat analisis timeframe ini.', mtf: 'Pelbagai timeframe', signals: 'Signal',
    lot: 'Saiz lot dicadangkan', lotManual: 'Lot manual', riskAmt: 'Risiko sebenar', target: 'Risiko sasaran', profit: 'Untung jika TP', slPips: 'Jarak SL', tpPips: 'Jarak TP', pipVal: 'Nilai 1 pip', margin: 'Anggaran margin', fillCalc: 'Isi baki, risiko, entry dan stop loss.', slSide: 'Stop loss mesti di {s} entry untuk {d}.', tpSide: 'Take profit mesti di {s} entry untuk {d}.', below: 'bawah', above: 'atas', minLot: 'Lot dikira {x} lebih kecil daripada minimum {m}. Menggunakan {m} akan melebihi risiko sasaran.', overRisk: 'Lot ini melebihi risiko sasaran.', overMargin: 'Margin melebihi baki akaun.', specLive: 'Diterima daripada broker anda melalui EA Bridge ({s}).', specDef: 'Nilai lazim GOLD (1 lot = 100 oz). Semak spesifikasi simbol dalam MT4 dan ubah jika berbeza.', noSigUse: 'Tiada signal aktif untuk digunakan.', filled: 'Butiran signal diisi.',
    all: 'Semua', active: 'Aktif', expired: 'Tamat', closed: 'Selesai', noActive: 'Tiada signal {d} aktif.', none: 'Tiada signal', noneMsg: 'Tiada rekod sepadan dengan pilihan ini.', left: 'baki {t}', pending: 'TAMAT, MENUNGGU KEPUTUSAN', quality: 'Kualiti', issued: 'Dikeluarkan', expiry: 'Tamat',
    netPips: 'NET PIPS', totalSig: 'Jumlah signal', winRate: 'Win rate', day: 'Hari', week: 'Minggu', month: 'Bulan', custom: 'Tersuai', noDays: 'Tiada signal selesai dalam tempoh ini', beT: 'Break even', slHit: 'SL kena', tpHit: 'TP kena', pf: 'Profit factor', dd: 'Drawdown maksimum', avgP: 'Purata pips', avgRR: 'Purata RR dirancang', avgR: 'Purata R sebenar', amb: 'Ambiguous (tidak dikira)', open: 'Masih aktif', exp: 'Tamat tempoh', perf: 'Prestasi terperinci', group: 'Kumpulan', nClosed: 'Selesai',
    mfe: 'Pergerakan terbaik (MFE)', mae: 'Pergerakan terburuk (MAE)', peak: 'Pips puncak', closeP: 'Harga tutup', closedAt: 'Ditutup', result: 'Keputusan', cond: 'Keadaan pasaran', breakdown: 'Pecahan skor', wait: 'Menunggu', ambNote: 'TP dan SL disentuh dalam candle yang sama dan urutannya tidak diketahui. Signal ini tidak dikira dalam statistik.',
    newsNo: 'Kalendar ekonomi belum disambung. Tetapkan NEWS_PROVIDER dan NEWS_API_KEY pada Worker.', newsNone: 'Tiada berita', actual: 'Sebenar', forecast: 'Ramalan', previous: 'Sebelum', usdOnly: 'USD sahaja', high: 'Tinggi', medium: 'Sederhana', low: 'Rendah', newsStale: 'Sumber berita gagal dikemas kini. Data terakhir dipaparkan.',
    saved: 'Bersambung. Database dan Bridge key sedia.', savedWarn: 'API dijumpai tetapi belum sedia: {m}', badUrl: 'URL mesti bermula dengan https://', cleared: 'URL dikosongkan.', notifOn: 'Aktifkan notifikasi', notifDenied: 'Notifikasi disekat dalam tetapan pelayar.', trendW: { BULLISH: 'BULLISH', BEARISH: 'BEARISH', NEUTRAL: 'NEUTRAL' }, sbk: { trend: 'Trend', structure: 'Struktur', momentum: 'Momentum', liquidity: 'Kecairan', support_resistance: 'Support/resistance', volume: 'Volume', volatility: 'Volatiliti' } },
  en: { setupT: "Setup validation", gradeW: "Grade", belowA: "BELOW A", origScore: "Original score", passed: "Checks passed", final: "Final grade", why: "Not passed because", allPass: "All checks passed", zoneN: "Nearest zone", zoneX: "Zone invalid beyond", chartOff: "Chart is not open in MT4", gradeNote: "The grade is a quality classification, not a win probability. It is unproven and never filters a signal.", gGrade: "Setup grade", gProfile: "Profile", regimeS: "Regime", profT: "{p} setup", notRec: "Not recorded", sysTitle: "System centre", tStatus: "STATUS", tEvents: "NOTIFICATIONS", tErrors: "ERRORS", momentum: "Momentum", volShort: "Volatility", strength: "BUY %", conflict: "Conflicting timeframes: {l}", aligned: "All aligned", noConf: "No conflict", overall: "Overall", liqTitle: "Structure and liquidity", lastStr: "Last structure", lastSweep: "Last sweep", eff: "Move efficiency", effN: {"side":"SIDEWAYS","norm":"NORMAL","dir":"DIRECTIONAL"}, atrR: "ATR now / usual", spAtr: "Spread / ATR", rangeP: "Position in range", sessTitle: "Market sessions (Malaysia time)", warnFor: "{d} warnings", noWarn: "No warnings", warnNote: "Warnings are information only. Historical tests did not prove that they can filter signals, so they never change a signal.", mt4: "MT4 to broker", bridge: "EA Bridge", api: "API", dbs: "Supabase database", priceF: "Price", lastSig: "Last signal", lastRes: "Last result", lastTx: "Last transmission", queue: "Waiting in queue", err24: "API errors (24 h)", dup24: "Duplicate signals refused (24 h)", key401: "Attempts with a wrong key (24 h)", unset: "Expired signals without a result", ago: "{t} ago", never: "none yet", noEvents: "No notifications yet", noEventsMsg: "New signals, TP, SL and BE will be listed here.", noErrors: "No errors recorded", noErrorsMsg: "App errors on this device will be listed here.", clear: "Clear", oldApi: "The server has not been upgraded yet. Some statuses are not available.", upd: "Updated every 10 seconds.", insTitle: "Performance intelligence", few: "Only {n} closed signals. At least {m} are needed before drawing conclusions.", expP: "Expectancy", expR: "Expectancy (R)", ci: "95% range", runW: "Wins in a row", runL: "Losses in a row", hold: "Average holding", freq: "Signals per day", noTp: "No TP", reach: "TP level reached", gSession: "Session", gRegime: "Market condition", gSpread: "Spread (points)", gChecks: "Warnings", gWarning: "Warning type", price: "Now", settings: 'Settings', session: 'Session', calcTitle: 'Lot size calculator', useSignal: 'Use current signal', balance: 'Account balance', riskPct: 'Risk (%)', leverage: 'Leverage 1:', manualLot: 'Manual lot (optional)', autoLot: 'Empty = calculated', pipCalc: 'Pip calculator', specTitle: 'Broker contract specification', contract: 'Contract size', more: 'Show more', from: 'From', to: 'To', pipsDay: 'Pips per day', history: 'Signal history',
    disclaimer: 'Signals only, no trade is ever opened automatically. The quality score is a strategy confluence score, not a win probability. Gold trading is high risk and past performance does not guarantee future results.',
    apiUrl: 'API URL (Cloudflare Worker)', accessCode: 'Access code (if set)', saveTest: 'Save and test', notif: 'Browser notifications', notifNote: 'Notifications arrive while the app is open, including in the background. For alerts with the app closed, use MT4 push.',
    live: 'LIVE', delayed: 'NO TICKS', bridgeOff: 'BRIDGE OFFLINE', offline: 'OFFLINE', notConn: 'NOT CONNECTED', apiErr: 'API ERROR', errBanner: 'The server cannot be reached. Showing the last data from {t}.', offBanner: 'No internet. Showing the last data from {t}.', loading: 'Loading',
    needApi: 'API not connected', needApiMsg: 'Enter your Worker URL in Settings. No made-up prices are shown.', openSet: 'Open settings', retry: 'Try again', errTitle: 'Data could not be loaded', errOff: 'You are offline.', errAuth: 'The access code is wrong or missing.', errRate: 'Too many requests. Try again in a moment.', errSrv: 'The server cannot be reached. The app will keep trying.',
    noCandles: 'No candles yet', noCandlesMsg: 'Candles appear once the MT4 EA Bridge starts sending data.', trend: 'Trend', structure: 'Structure', regime: 'Market regime', vol: 'Volatility', decision: 'Decision', scores: 'BUY / SELL score', support: 'Support', resistance: 'Resistance', intel: 'Market analysis', noState: 'Attach the indicator to a {tf} chart in MT4 to see analysis for this timeframe.', mtf: 'Multi-timeframe', signals: 'Signals',
    lot: 'Suggested lot size', lotManual: 'Manual lot', riskAmt: 'Actual risk', target: 'Target risk', profit: 'Profit at TP', slPips: 'SL distance', tpPips: 'TP distance', pipVal: 'Value of 1 pip', margin: 'Estimated margin', fillCalc: 'Enter balance, risk, entry and stop loss.', slSide: 'Stop loss must be {s} entry for a {d}.', tpSide: 'Take profit must be {s} entry for a {d}.', below: 'below', above: 'above', minLot: 'The calculated lot {x} is below the minimum {m}. Trading {m} would exceed your target risk.', overRisk: 'This lot exceeds your target risk.', overMargin: 'Margin exceeds the account balance.', specLive: 'Received from your broker through the EA Bridge ({s}).', specDef: 'Typical GOLD values (1 lot = 100 oz). Check the symbol specification in MT4 and change them if different.', noSigUse: 'There is no active signal to use.', filled: 'Signal details filled in.',
    all: 'All', active: 'Active', expired: 'Expired', closed: 'Closed', noActive: 'No active {d} signal.', none: 'No signals', noneMsg: 'No records match this selection.', left: '{t} left', pending: 'EXPIRED, AWAITING RESULT', quality: 'Quality', issued: 'Issued', expiry: 'Expires',
    netPips: 'NET PIPS', totalSig: 'Total signals', winRate: 'Win rate', day: 'Day', week: 'Week', month: 'Month', custom: 'Custom', noDays: 'No signals closed in this period', beT: 'Break even', slHit: 'SL hit', tpHit: 'TP hit', pf: 'Profit factor', dd: 'Maximum drawdown', avgP: 'Average pips', avgRR: 'Average planned RR', avgR: 'Average realised R', amb: 'Ambiguous (not counted)', open: 'Still active', exp: 'Expired', perf: 'Detailed performance', group: 'Group', nClosed: 'Closed',
    mfe: 'Best excursion (MFE)', mae: 'Worst excursion (MAE)', peak: 'Peak pips', closeP: 'Close price', closedAt: 'Closed', result: 'Result', cond: 'Market condition', breakdown: 'Score breakdown', wait: 'Waiting', ambNote: 'TP and SL were touched inside the same candle and the order is unknown. This signal is not counted in the statistics.',
    newsNo: 'The economic calendar is not connected. Set NEWS_PROVIDER and NEWS_API_KEY on the Worker.', newsNone: 'No news', actual: 'Actual', forecast: 'Forecast', previous: 'Previous', usdOnly: 'USD only', high: 'High', medium: 'Medium', low: 'Low', newsStale: 'The news source failed to update. Showing the last data.',
    saved: 'Connected. Database and Bridge key are ready.', savedWarn: 'API found but not ready: {m}', badUrl: 'The URL must start with https://', cleared: 'URL cleared.', notifOn: 'Enable notifications', notifDenied: 'Notifications are blocked in the browser settings.', trendW: { BULLISH: 'BULLISH', BEARISH: 'BEARISH', NEUTRAL: 'NEUTRAL' }, sbk: { trend: 'Trend', structure: 'Structure', momentum: 'Momentum', liquidity: 'Liquidity', support_resistance: 'Support/resistance', volume: 'Volume', volatility: 'Volatility' } },
};
const store = {
  get(k, d) { try { const v = localStorage.getItem('gqa.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('gqa.' + k, JSON.stringify(v)); } catch { /* storage full or blocked: app still works */ } },
};
const S = {
  lang: store.get('lang', 'ms'), api: store.get('api', DEFAULT_API), code: store.get('code', ''), env: store.get('env', 'live'), tf: store.get('tf', 'M15'), page: 'chart',
  layers: store.get('layers', { ema: true, rsi: true, macd: true, sr: true, sig: true }), market: null, marketAt: 0, marketErr: null, candles: {}, sigs: [], sigTotal: 0, filter: 'all', latest: null,
  range: 'week', anchor: null, custom: null, news: null, newsF: { usd: true, impact: 'all' }, notif: store.get('notif', { on: false, BUY: true, SELL: true, TP: true, SL: true, BE: true }), specEdit: store.get('spec', {}),
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const t = (k, o) => { let v = TEXT[S.lang][k] ?? k; if (o) for (const x in o) v = v.replaceAll('{' + x + '}', o[x]); return v; };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fmt = (v, d = 2) => (v === null || v === undefined || !Number.isFinite(+v) ? '-' : (+v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));
const signed = (v, d = 1) => (v === null || v === undefined ? '-' : (v > 0 ? '+' : '') + fmt(v, d));
const cls = v => (v > 0 ? 'up' : v < 0 ? 'dn' : 'mut');
const TZ = 'Asia/Kuala_Lumpur';
const loc = () => (S.lang === 'ms' ? 'ms-MY' : 'en-GB');
const dt = (v, o) => new Intl.DateTimeFormat(loc(), { timeZone: TZ, hourCycle: 'h23', ...o }).format(new Date(v));
const when = v => (v ? dt(v, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '-');
const dayKey = v => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(v));
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const dayText = (d, o) => new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(new Date(d + 'T00:00:00Z'));
const WARN = [['SIDEWAYS', 'Pasaran mendatar', 'Sideways market'], ['MTF', 'Lawan timeframe besar', 'Against a higher timeframe'], ['LATE', 'Entry lewat', 'Late entry'], ['WEAK', 'Momentum lemah', 'Weak momentum'], ['SPIKE', 'Candle lonjakan', 'Spike candle'], ['FAKE', 'Breakout lemah', 'Weak breakout'], ['TRAP', 'Sweep lawan arah', 'Opposite sweep'], ['QUIET', 'Sesi perlahan', 'Quiet session'], ['SPREAD', 'SL dekat dengan spread', 'Stop close to spread']];   // bit order = QF_* in the indicator
const warnName = w => (S.lang === 'ms' ? w[1] : w[2]);
const warns = f => WARN.filter((_, i) => (f >> i) & 1);
// ten setup checks, bit order = CK_* in the indicator: name, then the reason shown when it did not pass
const CHECK = [['Trend sejajar', 'Trend aligned', 'Trend bercanggah', 'Trend conflict'], ['Struktur disahkan', 'Structure confirmed', 'Tiada struktur', 'No structure'], ['Momentum', 'Momentum', 'Momentum lemah', 'Weak momentum'], ['Kecairan menyokong', 'Liquidity in favour', 'Tiada kecairan', 'No liquidity'], ['Lokasi entry', 'Entry location', 'Lokasi entry lemah', 'Poor entry location'],
  ['Candle pengesahan', 'Confirmation candle', 'Candle lemah', 'Weak candle'], ['Spread sesuai', 'Spread suitable', 'Spread tinggi', 'High spread'], ['Volatiliti normal', 'Normal volatility', 'Volatiliti tidak normal', 'Abnormal volatility'], ['Ruang ke TP1', 'Room to TP1', 'Tiada ruang ke TP1', 'No room to TP1'], ['Timeframe besar setuju', 'Higher timeframe agrees', 'Timeframe besar tidak setuju', 'Higher timeframe disagrees']];
const REASON = { DATA: ['Data tidak mencukupi', 'Insufficient data'], VOLATILITY: ['Volatiliti tidak normal', 'Abnormal volatility'], SPREAD: ['Spread melebihi had', 'Spread above the limit'], NEWS: ['Sekatan berita', 'News restriction'], CONFLICT: ['Skor BUY dan SELL bercanggah', 'BUY and SELL scores conflict'], SCORE: ['Skor bawah minimum', 'Score below the minimum'], COST: ['SL terlalu dekat dengan spread', 'Stop too close to the spread'] };
const L2 = a => a[S.lang === 'ms' ? 0 : 1], profileOf = tf => (tf === 'M1' || tf === 'M5' ? 'SCALPING' : 'INTRADAY');
const passCount = c => CHECK.filter((_, i) => (c >> i) & 1).length, gradeText = g => (g === 2 ? 'A+' : g === 1 ? 'A' : t('belowA'));
const fails = (c, f = 0) => [...CHECK.filter((_, i) => !((c >> i) & 1)).map(x => L2(x.slice(2))), ...((f >> 5) & 1 ? [S.lang === 'ms' ? 'Breakout tidak sah' : 'Invalid breakout'] : [])];
const checkList = c => `<div class="checks">${CHECK.map((x, i) => { const y = (c >> i) & 1; return `<span class="${y ? 'y' : 'x'}">${y ? '&#10003;' : '&#10007;'} ${esc(L2(x))}</span>`; }).join('')}</div>`;
const span = s => (s < 90 ? Math.max(0, Math.round(s)) + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : s < 172800 ? (s / 3600).toFixed(1) + ' h' : Math.round(s / 86400) + ' d');
const TFS = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4'];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ------------------------------------------------------------------ API
class Fail extends Error { constructor(kind) { super(kind); this.kind = kind; } }
async function api(path) {
  if (!S.api) throw new Fail('unset');
  if (!navigator.onLine && !/^http:\/\/(127|localhost)/.test(S.api)) throw new Fail('offline');
  let r;
  try { r = await fetch(S.api + path, { headers: S.code ? { Authorization: 'Bearer ' + S.code } : {}, signal: AbortSignal.timeout(12000) }); } catch { if (navigator.onLine) logError('NETWORK', path.split('?')[0]); throw new Fail(navigator.onLine ? 'server' : 'offline'); }
  if (r.status === 401) throw new Fail('auth');
  if (r.status === 429) throw new Fail('rate');
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.ok === false) { logError('API ' + r.status, path.split('?')[0]); throw new Fail('server'); }
  return j;
}
const q = o => '?' + Object.entries(o).filter(([, v]) => v).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
function stateBox(kind, title, msg) {
  if (kind === 'empty') return `<div class="state"><b>${esc(title)}</b>${esc(msg || '')}</div>`;
  if (kind === 'unset') return `<div class="state"><b>${esc(t('needApi'))}</b>${esc(t('needApiMsg'))}<br><button class="ghost" data-act="settings">${esc(t('openSet'))}</button></div>`;
  const m = { offline: 'errOff', auth: 'errAuth', rate: 'errRate' }[kind] || 'errSrv';
  return `<div class="state"><b>${esc(t('errTitle'))}</b>${esc(t(m))}<br><button class="ghost" data-act="${kind === 'auth' ? 'settings' : 'retry'}">${esc(t(kind === 'auth' ? 'openSet' : 'retry'))}</button></div>`;
}
const skeleton = n => '<div class="sk"></div>'.repeat(n);
function setHtml(el, html) { if (el._h !== html) { el._h = html; el.innerHTML = html; } }
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200); }
function count(el, to, d, f = v => signed(v, d)) {   // animated number
  const from = el._v ?? 0; el._v = to;
  if (calm || from === to || document.hidden) { el.textContent = f(to); return; }
  const t0 = performance.now(), run = ++count.id; el._r = run;
  const step = n => { if (el._r !== run) return; const k = Math.min(1, (n - t0) / 700), e = 1 - (1 - k) ** 3; el.textContent = f(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
count.id = 0;

// ------------------------------------------------------------------ live price
async function loadMarket() {
  try { const j = await api('/api/market'); S.market = j.data; S.marketErr = null; S.marketAt = Date.now(); if (j.data) store.set('market', { d: j.data, at: S.marketAt }); }
  catch (e) { S.marketErr = e.kind; if (!S.market) { const c = store.get('market', null); if (c && S.api) { S.market = c.d; S.marketAt = c.at; } } }
  drawMarket();
}
function liveStatus() {
  if (!S.api) return ['off', 'notConn'];
  if (S.marketErr === 'offline') return ['off', 'offline'];
  if (S.marketErr) return ['off', 'apiErr'];
  if (!S.market) return ['off', 'notConn'];
  const now = Date.parse(S.market.server_now) / 1000, rec = now - Date.parse(S.market.received_at) / 1000, tick = now - S.market.tick_time;
  if (rec > 150) return ['off', 'bridgeOff'];
  return tick > 90 ? ['warn', 'delayed'] : ['on', 'live'];
}
function drawMarket() {
  const m = S.market, el = $('#price'), [c, k] = liveStatus();
  if (m) {
    const p = +m.bid, old = el._p;
    el.textContent = fmt(p, m.spec?.digits ?? 2);
    if (old !== undefined && old !== p) { el.className = p > old ? 'up' : 'dn'; setTimeout(() => (el.className = ''), 500); }
    el._p = p;
    $('#spread').textContent = Math.round(m.spread_points) + ' pt';
  } else { el.textContent = '--'; $('#spread').textContent = '--'; }
  $('#session').textContent = sessionNow();
  $('#live').className = 'live ' + c; $('#liveText').textContent = t(k);
  const b = $('#banner'), stale = k === 'offline' || (k === 'apiErr' && S.marketAt > 0);
  b.hidden = !stale; if (stale) b.textContent = t(k === 'offline' ? 'offBanner' : 'errBanner', { t: S.marketAt ? when(S.marketAt) : '-' });
  drawIntel(); syncSpec(); if (S.page === 'signal' && S.latest) drawCurrent();
}
function sessionNow(d = new Date()) {   // UTC sessions, same rule as the MT4 indicator
  const m = d.getUTCHours() * 60 + d.getUTCMinutes(), l = m >= 420 && m < 960, n = m >= 750 && m < 1260;
  return l && n ? 'LONDON+NY' : l ? 'LONDON' : n ? 'NEW YORK' : m >= 1380 || m < 420 ? 'ASIAN' : 'OFF';
}
// analysis of a chart that was closed in MT4 is old: compare its last closed bar with the last tick, never show it as current
function stateOf(tf) {
  const x = S.market?.states?.[tf], sec = [60, 300, 900, 1800, 3600, 14400][TFS.indexOf(tf)];
  return x && S.market.tick_time - Date.parse(x.bar_time) / 1000 <= 3 * sec + 60 ? x : undefined;
}
function drawIntel() {
  const st = stateOf(S.tf), any = st?.mtf ? st : TFS.map(stateOf).find(x => x?.mtf);
  const tr = x => `<b class="${x === 'BULLISH' ? 'up' : x === 'BEARISH' ? 'dn' : 'gold'}">${esc(x || '-')}</b>`;
  const kv = (k, v) => `<div><small>${esc(t(k))}</small>${v}</div>`, b = v => `<b>${esc(v ?? '-')}</b>`;
  const dc = st?.decision;
  setHtml($('#intel'), `<div class="head"><h2>${esc(t('intel'))} ${S.tf}</h2></div>` + (st
    ? `<div class="kv">${kv('trend', tr(st.trend))}${kv('structure', tr(st.structure))}${kv('decision', `<b class="${dc === 'BUY' ? 'up' : dc === 'SELL' ? 'dn' : 'gold'}">${esc(dc)}</b>`)}${kv('scores', b(`${st.buy_score} / ${st.sell_score}`))}${kv('regime', b(st.regime))}${kv('vol', b(st.volatility))}${kv('support', b(fmt(st.support)))}${kv('resistance', b(fmt(st.resistance)))}<div><small>RSI</small>${b(fmt(st.rsi, 1))}</div><div><small>ADX</small>${b(fmt(st.adx, 1))}</div><div><small>ATR</small>${b(fmt(st.atr))}</div></div>`
    : `<p class="mut">${esc(S.api ? t('noState', { tf: S.tf }) : t('needApiMsg'))}</p>`));
  const m = any?.mtf;
  $('#mtf').hidden = !m;
  $('#mtf').hidden = !m; if (m) drawMatrix(m);
  drawLiq(st); drawSess(); drawSetup(st); drawProfiles();
}
// setup validation: shown next to the original score, never replaces it
function setupOf(st) {
  if (!st || st.checks_buy === undefined || st.checks_sell === undefined) return null;
  const d = st.buy_score >= st.sell_score ? 'BUY' : 'SELL', k = d.toLowerCase(), g = st['grade_' + k], c = st['checks_' + k];
  const why = [...(REASON[st.reason] ? [L2(REASON[st.reason])] : []), ...fails(c, st['flags_' + k])];
  return { d, c, g, score: st[k + '_score'], zone: st['zone_' + k], none: st.decision === 'NO TRADE' || g === 0, why };
}
const setupTag = x => `<b class="${x.none ? 'gold' : 'up'}">${esc(x.none ? 'NO TRADE' : gradeText(x.g))}</b>`;
function drawSetup(st) {
  const el = $('#setup'), x = setupOf(st); el.hidden = !x; if (!x) return;
  const kv = (k, v, c = '') => `<div><small>${esc(t(k))}</small><b class="${c}">${v}</b></div>`, z = x.zone;
  setHtml(el, `<div class="head"><h2>${esc(t('setupT'))} ${S.tf}</h2><span class="tag">${profileOf(S.tf)}</span></div><div class="kv"><div><small>${esc(t('final'))}</small>${setupTag(x)}</div>${kv('origScore', `${x.d} ${+x.score}/100`, x.d === 'BUY' ? 'up' : 'dn')}${kv('passed', passCount(x.c) + '/10')}${kv('zoneN', z ? `${esc(z.kind)} ${fmt(z.lo)} - ${fmt(z.hi)}` : '-')}${kv('zoneX', z ? fmt(x.d === 'BUY' ? z.lo : z.hi) : '-')}</div>${checkList(x.c)}<h3>${esc(t('why'))}</h3><div class="warns" style="margin:0">${x.why.length ? x.why.map(w => `<span>${esc(w)}</span>`).join('') : `<small class="mut">${esc(t('allPass'))}</small>`}</div><p class="note">${esc(t('gradeNote'))}</p>`);
}
function drawProfiles() {   // one line per timeframe, only from charts that are open in MT4 now
  const list = [['SCALPING', ['M1', 'M5']], ['INTRADAY', ['M15', 'M30', 'H1', 'H4']]].map(([p, l]) => [p, l.map(f => [f, setupOf(stateOf(f))])]);
  const el = $('#profiles'); el.hidden = !list.some(([, l]) => l.some(x => x[1])); if (el.hidden) return;
  setHtml(el, list.map(([p, l]) => `<div class="card"><div class="head"><h2>${esc(t('profT', { p }))}</h2></div>${l.map(([f, x]) => `<div class="mon"><span>${f}${x ? ` <b class="${x.d === 'BUY' ? 'up' : 'dn'}">${x.d}</b> ${+x.score}/100` : ''}<small>${esc(x ? `${passCount(x.c)}/10${x.why.length ? ' - ' + x.why.slice(0, 3).join(', ') : ''}` : t('chartOff'))}</small></span>${x ? setupTag(x) : '<b class="mut">-</b>'}</div>`).join('')}</div>`).join(''));
}
function alignment(m) {   // closed candles only, as sent by the indicator
  const ok = TFS.filter(f => m[f]?.ok), b = ok.filter(f => m[f].trend > 0), s = ok.filter(f => m[f].trend < 0), major = b.length >= s.length ? 1 : -1;
  return { n: ok.length, buy: b.length, sell: s.length, conflict: b.length && s.length ? (major > 0 ? s : b) : [], overall: b.length >= 5 ? 'STRONG BUY' : s.length >= 5 ? 'STRONG SELL' : b.length && s.length ? 'CONFLICT' : b.length >= 3 ? 'BUY' : s.length >= 3 ? 'SELL' : 'NEUTRAL' };
}
function drawMatrix(m) {
  const cell = (v, f) => (v === undefined || v === null ? ['-', 'n'] : f(v)), dir = v => (v > 0 ? ['BUY', 'u'] : v < 0 ? ['SELL', 'd'] : ['MIX', 'w']), a = alignment(m);
  const rows = [['trend', x => cell(x.trend, dir)], ['structure', x => cell(x.structure, v => (v > 0 ? ['UP', 'u'] : v < 0 ? ['DN', 'd'] : ['-', 'n']))], ['momentum', x => cell(x.momentum, v => [{ 2: 'OB', 1: 'UP', 0: '-', '-1': 'DN', '-2': 'OS' }[v], Math.abs(v) === 2 ? 'w' : v > 0 ? 'u' : v < 0 ? 'd' : 'n'])], ['volShort', x => cell(x.vol, v => [['LOW', 'MID', 'HIGH'][v] ?? '-', v === 1 ? 'n' : 'w'])], ['regimeS', x => cell(x.regime, v => (v === 1 ? ['TRD', 'n'] : ['RNG', 'w']))], ['strength', x => cell(x.buy, v => [String(+v), v >= 60 ? 'u' : v <= 40 ? 'd' : 'w'])]];
  setHtml($('#mtf'), `<div class="head"><h2>${esc(t('mtf'))}</h2><b class="${/BUY/.test(a.overall) ? 'up' : /SELL/.test(a.overall) ? 'dn' : 'gold'}" id="overall">${a.overall}</b></div><div class="matrix"><span class="h"></span>${TFS.map(f => `<span class="h ${f === S.tf ? 'on' : ''}">${f}</span>`).join('')}${rows.map(([k, f]) => `<span class="l">${esc(t(k))}</span>` + TFS.map(tf => { const [x, c] = m[tf]?.ok ? f(m[tf]) : ['N/A', 'n']; return `<span class="${c}">${esc(x)}</span>`; }).join('')).join('')}</div><div class="sum"><span class="tag win">BUY ${a.buy}/6</span><span class="tag loss">SELL ${a.sell}/6</span><span class="tag ${a.conflict.length ? 'amb' : ''}">${esc(a.conflict.length ? t('conflict', { l: a.conflict.join(', ') }) : t(a.buy === 6 || a.sell === 6 ? 'aligned' : 'noConf'))}</span></div>`);
}
function drawLiq(st) {
  const el = $('#liq'); el.hidden = !st || st.efficiency === undefined; if (el.hidden) return;
  const kv = (k, v, c = '') => `<div><small>${esc(t(k))}</small><b class="${c}">${v}</b></div>`, ev = e => (e ? `${esc(e.kind)} ${e.dir > 0 ? 'BUY' : 'SELL'} ${fmt(e.price)}<small>${esc(when(e.time))}</small>` : '-'), e = st.efficiency, k = e < 0.2 ? 'side' : e > 0.5 ? 'dir' : 'norm', sp = st.atr > 0 && S.market ? (S.market.ask - S.market.bid) / st.atr * 100 : null;
  const w = d => { const l = warns(d === 'BUY' ? st.flags_buy : st.flags_sell); return `<h3>${esc(t('warnFor', { d }))}</h3><div class="warns" style="margin:0">${l.length ? l.map(x => `<span>${esc(warnName(x))}</span>`).join('') : `<small class="mut">${esc(t('noWarn'))}</small>`}</div>`; };
  setHtml(el, `<div class="head"><h2>${esc(t('liqTitle'))} ${S.tf}</h2></div><div class="kv">${kv('lastStr', ev(st.event), st.event ? (st.event.dir > 0 ? 'up' : 'dn') : '')}${kv('lastSweep', ev(st.sweep), st.sweep ? (st.sweep.dir > 0 ? 'up' : 'dn') : '')}${kv('eff', `${fmt(e)} ${esc(t('effN')[k])}`, k === 'side' ? 'gold' : '')}${kv('atrR', fmt(st.atr_ratio) + 'x')}${kv('spAtr', sp === null ? '-' : fmt(sp, 1) + '%')}</div>${st.range_pos >= 0 ? `<div class="rng"><i style="left:${+st.range_pos}%"></i></div><div class="ends"><span>DISCOUNT</span><b>${esc(t('rangeP'))} ${+st.range_pos}%</b><span>PREMIUM</span></div>` : ''}${w('BUY')}${w('SELL')}<p class="note">${esc(t('warnNote'))}</p>`);
}
function drawSess(d = new Date()) {   // UTC sessions drawn on a Malaysian clock (UTC+8, no daylight saving)
  const X = [['ASIAN', 1380, 1860, '#6fd0ff'], ['LONDON', 420, 960, '#ecbe50'], ['NEW YORK', 750, 1260, '#14f0a4']], pc = v => (v / 14.4).toFixed(2), now = (d.getUTCHours() * 60 + d.getUTCMinutes() + 480) % 1440;
  const bars = X.map(([n, a, b, c], r) => { const s = (a + 480) % 1440, len = b - a, put = (x, w, tx) => `<s style="left:${pc(x)}%;width:${pc(w)}%;top:${3 + r * 16}px;background:${c}33;color:${c}">${tx}</s>`; return s + len > 1440 ? put(s, 1440 - s, s > 1080 ? '' : n) + put(0, s + len - 1440, s > 1080 ? n : '') : put(s, len, n); }).join('');
  setHtml($('#sess'), `<div class="head"><h2>${esc(t('sessTitle'))}</h2><b class="gold">${sessionNow(d)}</b></div><div class="day24">${bars}<u style="left:${pc(now)}%"></u></div><div class="ends" style="margin-top:4px"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>`);
}

// ------------------------------------------------------------------ chart maths (closed + forming candles as sent by MT4)
function ema(a, n) {   // seeded with a simple average, empty until enough data
  const out = Array(a.length).fill(null); if (a.length < n) return out;
  let v = a.slice(0, n).reduce((x, y) => x + y, 0) / n; out[n - 1] = v; const k = 2 / (n + 1);
  for (let i = n; i < a.length; i++) { v = a[i] * k + v * (1 - k); out[i] = v; }
  return out;
}
function rsi(a, n = 14) {
  const out = Array(a.length).fill(null); let u = 0, d = 0;
  for (let i = 1; i < a.length; i++) {
    const e = a[i] - a[i - 1], x = Math.max(e, 0), y = Math.max(-e, 0);
    if (i <= n) { u += x / n; d += y / n; } else { u = (u * (n - 1) + x) / n; d = (d * (n - 1) + y) / n; }
    if (i >= n) out[i] = d === 0 ? (u === 0 ? 50 : 100) : 100 - 100 / (1 + u / d);
  }
  return out;
}
function macd(a) {     // MT4 convention: signal line is a simple average of 9
  const f = ema(a, 12), s = ema(a, 26), m = a.map((_, i) => (s[i] === null ? null : f[i] - s[i]));
  const g = m.map((_, i) => { const w = m.slice(i - 8, i + 1); return i >= 8 && w.length === 9 && w.every(v => v !== null) ? w.reduce((x, y) => x + y, 0) / 9 : null; });
  return { m, g };
}

// ------------------------------------------------------------------ chart page
const V = { end: null, n: 70, hover: null, d: null, charts: null };
async function loadCandles() {
  const tf = S.tf, el = $('#chartState');
  if (!S.candles[tf]) { el.classList.add('on'); setHtml(el, `<div class="state">${esc(t('loading'))}</div>`); }
  try {
    const [c, s] = await Promise.all([api('/api/candles' + q({ timeframe: tf, limit: 500 })), api('/api/signals' + q({ env: S.env, timeframe: tf, limit: 60 }))]);
    if (tf !== S.tf) return;
    S.candles[tf] = c.candles; S.chartSigs = s.signals;
    if (!c.candles.length) { el.classList.add('on'); setHtml(el, stateBox('empty', t('noCandles'), t('noCandlesMsg'))); return; }
    el.classList.remove('on'); prepare(); drawCharts();
  } catch (e) { if (!S.candles[tf]?.length) { el.classList.add('on'); setHtml(el, stateBox(e.kind || 'server')); } }
}
function prepare() {
  const c = S.candles[S.tf] || [], cl = c.map(k => +k[4]);
  V.d = { c, e9: ema(cl, 9), e21: ema(cl, 21), e50: ema(cl, 50), e200: ema(cl, 200), rsi: rsi(cl), ...macd(cl) };
  if (V.end === null || V.end > c.length) V.end = c.length;
}
const C = { buy: '#14f0a4', sell: '#ff4268', gold: '#ecbe50', blue: '#1e90ff', mut: '#93a3c8', line: 'rgba(96,150,255,.10)' };
const candlePlugin = {
  id: 'candles',
  beforeDatasetsDraw(ch) {
    const { ctx, chartArea: a, scales: { x, y } } = ch; if (!V.d) return;
    ctx.save(); ctx.beginPath(); ctx.rect(a.left, a.top, a.width, a.height); ctx.clip();
    const w = Math.max(1, Math.min(14, (a.width / V.n) * 0.66)), st = stateOf(S.tf);
    if (S.layers.sr && st) for (const [p, col] of [[st.support, C.buy], [st.resistance, C.sell]]) if (p) { const h = Math.max(4, Math.abs(y.getPixelForValue(p) - y.getPixelForValue(p + 0.24 * (st.atr || 1)))); ctx.fillStyle = col + '22'; ctx.fillRect(a.left, y.getPixelForValue(p) - h / 2, a.width, h); }
    for (let i = V.end - V.n; i < V.end; i++) {
      const k = V.d.c[i]; if (!k) continue;
      const X = x.getPixelForValue(i), up = +k[4] >= +k[1]; ctx.strokeStyle = ctx.fillStyle = up ? C.buy : C.sell; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(X, y.getPixelForValue(+k[2])); ctx.lineTo(X, y.getPixelForValue(+k[3])); ctx.stroke();
      const o = y.getPixelForValue(+k[1]), c = y.getPixelForValue(+k[4]); ctx.fillRect(X - w / 2, Math.min(o, c), w, Math.max(1, Math.abs(c - o)));
    }
    ctx.restore();
  },
  afterDatasetsDraw(ch) {
    const { ctx, chartArea: a, scales: { x, y } } = ch; if (!V.d?.c.length) return;
    ctx.save(); ctx.font = '600 11px "Segoe UI",system-ui,sans-serif';
    ctx.beginPath(); ctx.rect(a.left, a.top, a.width + 60, a.height); ctx.clip();
    if (S.layers.sig) {
      for (const s of S.chartSigs || []) {
        const i = barAt(Date.parse(s.generated_at) / 1000 - 1); if (i < V.end - V.n || i >= V.end) continue;   // candle that produced it
        const k = V.d.c[i], up = s.direction === 'BUY', X = x.getPixelForValue(i), Y = y.getPixelForValue(+(up ? k[3] : k[2])) + (up ? 8 : -8);
        ctx.fillStyle = up ? C.buy : C.sell; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - 6, Y + (up ? 11 : -11)); ctx.lineTo(X + 6, Y + (up ? 11 : -11)); ctx.fill(); ctx.shadowBlur = 0;
      }
      const act = (S.chartSigs || []).find(s => s.is_active);
      if (act) for (const [n, k, col] of [['ENTRY', 'entry', C.gold], ['SL', 'stop_loss', C.sell], ['TP1', 'tp1', C.buy], ['TP2', 'tp2', C.buy], ['TP3', 'tp3', C.buy]]) {
        const Y = y.getPixelForValue(+act[k]); if (Y < a.top || Y > a.bottom) continue;
        ctx.strokeStyle = ctx.fillStyle = col; ctx.setLineDash(k === 'entry' ? [] : [5, 4]); ctx.beginPath(); ctx.moveTo(a.left, Y); ctx.lineTo(a.right, Y); ctx.stroke(); ctx.setLineDash([]); ctx.fillText(n, a.left + 4, Y - 4);
      }
    }
    const last = +V.d.c.at(-1)[4], Y = y.getPixelForValue(last);
    if (Y > a.top && Y < a.bottom) { ctx.strokeStyle = C.blue; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(a.left, Y); ctx.lineTo(a.right, Y); ctx.stroke(); ctx.fillStyle = C.blue; ctx.fillRect(a.right + 1, Y - 9, 58, 18); ctx.fillStyle = '#fff'; ctx.fillText(last.toFixed(2), a.right + 5, Y + 4); }
    if (V.hover !== null) { const X = x.getPixelForValue(V.hover); ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(200,215,255,.5)'; ctx.beginPath(); ctx.moveTo(X, a.top); ctx.lineTo(X, a.bottom); ctx.stroke(); }
    ctx.restore();
  },
};
function barAt(sec) { const c = V.d.c; let lo = 0, hi = c.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (c[m][0] <= sec) { r = m; lo = m + 1; } else hi = m - 1; } return r; }
function axis(extra = {}) { return { position: 'right', afterFit: s => (s.width = 58), grid: { color: C.line }, border: { display: false }, ticks: { color: C.mut, font: { size: 10 }, maxTicksLimit: 6 }, ...extra }; }
function makeCharts() {
  const line = (color, w = 1.4) => ({ type: 'line', data: [], borderColor: color, borderWidth: w, pointRadius: 0, tension: 0, spanGaps: false });
  const base = (yExtra, xTicks) => ({ animation: false, responsive: true, maintainAspectRatio: false, parsing: false, normalized: true, events: [], plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { type: 'linear', offset: false, grid: { color: C.line, display: xTicks }, border: { display: false }, afterBuildTicks: s => { const n = Math.max(2, Math.floor(s.width / 74)), st = Math.max(1, Math.ceil(V.n / n)); s.ticks = []; for (let i = V.end - 1 - Math.floor(st / 2); i >= V.end - V.n; i -= st) if (V.d?.c[i]) s.ticks.unshift({ value: i }); }, ticks: { display: xTicks, color: C.mut, font: { size: 10 }, maxRotation: 0, autoSkip: false, callback: v => { const k = V.d?.c[v]; return k ? dt(k[0] * 1000, ['H1', 'H4'].includes(S.tf) ? { day: '2-digit', month: 'short' } : { hour: '2-digit', minute: '2-digit' }) : ''; } } }, y: axis(yExtra) } });
  V.charts = {
    price: new Chart($('#c-price'), { type: 'line', data: { datasets: [line(C.buy), line(C.blue), line(C.gold), line('#c9cfe6', 1.8)] }, options: base({}, true), plugins: [candlePlugin] }),
    rsi: new Chart($('#c-rsi'), { type: 'line', data: { datasets: [line('#a78bfa', 1.6), { ...line('rgba(147,163,200,.35)', 1), borderDash: [4, 4] }, { ...line('rgba(147,163,200,.35)', 1), borderDash: [4, 4] }] }, options: base({ min: 0, max: 100, afterBuildTicks: s => (s.ticks = [30, 70].map(value => ({ value }))) }, false) }),
    macd: new Chart($('#c-macd'), { type: 'bar', data: { datasets: [{ type: 'bar', data: [], backgroundColor: [], barPercentage: 0.7, categoryPercentage: 1 }, line(C.gold)] }, options: base({ ticks: { color: C.mut, font: { size: 10 }, maxTicksLimit: 3 } }, false) }),
  };
}
function drawCharts() {
  if (!V.d?.c.length || S.page !== 'chart') return;
  if (!V.charts) makeCharts();
  const c = V.d.c; V.n = Math.max(20, Math.min(V.n, Math.max(20, c.length), 300)); V.end = Math.max(Math.min(V.n, c.length), Math.min(V.end, c.length));
  const a = V.end - V.n, pts = arr => { const o = []; for (let i = Math.max(0, a); i < V.end; i++) if (arr[i] !== null) o.push({ x: i, y: arr[i] }); return o; };
  let lo = Infinity, hi = -Infinity;
  for (let i = Math.max(0, a); i < V.end; i++) { lo = Math.min(lo, +c[i][3]); hi = Math.max(hi, +c[i][2]); }
  const act = S.layers.sig && V.end === c.length && (S.chartSigs || []).find(s => s.is_active);
  if (act) for (const k of ['stop_loss', 'tp1']) { lo = Math.min(lo, +act[k]); hi = Math.max(hi, +act[k]); }
  const pad = (hi - lo) * 0.07 || 1, { price, rsi: r, macd: m } = V.charts;
  for (const ch of [price, r, m]) { ch.options.scales.x.min = a - 0.6; ch.options.scales.x.max = V.end - 0.4; }
  price.options.scales.y.min = lo - pad; price.options.scales.y.max = hi + pad;
  [V.d.e9, V.d.e21, V.d.e50, V.d.e200].forEach((e, i) => (price.data.datasets[i].data = S.layers.ema ? pts(e) : []));
  price.update('none');
  $('#w-rsi').hidden = !S.layers.rsi; $('#w-macd').hidden = !S.layers.macd;
  if (S.layers.rsi) { r.data.datasets[0].data = pts(V.d.rsi); [30, 70].forEach((v, i) => (r.data.datasets[i + 1].data = [{ x: a - 1, y: v }, { x: V.end, y: v }])); r.update('none'); }
  if (S.layers.macd) { const h = pts(V.d.m); m.data.datasets[0].data = h; m.data.datasets[0].backgroundColor = h.map(p => (p.y >= 0 ? C.buy + '99' : C.sell + '99')); m.data.datasets[1].data = pts(V.d.g); m.update('none'); }
  drawOhlc();
}
function drawOhlc() {
  const i = V.hover ?? V.d.c.length - 1, k = V.d.c[i]; if (!k) return;
  const e = S.layers.ema ? [['9', V.d.e9, C.buy], ['21', V.d.e21, C.blue], ['50', V.d.e50, C.gold], ['200', V.d.e200, '#c9cfe6']].filter(x => x[1][i] !== null).map(x => `<span style="color:${x[2]}">EMA${x[0]} ${x[1][i].toFixed(2)}</span>`).join('') : '';
  setHtml($('#ohlc'), `<span>${esc(when(k[0] * 1000))}</span><span>O <b>${fmt(k[1])}</b></span><span>H <b>${fmt(k[2])}</b></span><span>L <b>${fmt(k[3])}</b></span><span>C <b class="${+k[4] >= +k[1] ? 'up' : 'dn'}">${fmt(k[4])}</b></span>${e}`);
}
function chartGestures() {
  const el = $('.plot.main'); let drag = null;
  const idx = e => { const ch = V.charts?.price; if (!ch) return null; const i = Math.round(ch.scales.x.getValueForPixel(e.clientX - el.getBoundingClientRect().left)); return i >= V.end - V.n && i < V.end && V.d.c[i] ? i : null; };
  el.addEventListener('pointerdown', e => { drag = { x: e.clientX, end: V.end, moved: false }; });
  el.addEventListener('pointermove', e => {
    if (!V.charts) return;
    if (drag && (e.buttons || e.pointerType === 'touch')) { const w = V.charts.price.chartArea.width / V.n, d = Math.round((drag.x - e.clientX) / w); if (d) { drag.moved = true; V.hover = null; V.end = drag.end + d; drawCharts(); } } else { V.hover = idx(e); V.charts.price.draw(); drawOhlc(); }
  });
  const up = e => { if (drag && !drag.moved && e.type === 'pointerup') { V.hover = idx(e); V.charts?.price.draw(); if (V.d) drawOhlc(); } drag = null; };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('pointerleave', () => { drag = null; if (V.hover !== null) { V.hover = null; V.charts?.price.draw(); drawOhlc(); } });
  $('#zIn').onclick = () => { V.n = Math.round(V.n * 0.7); drawCharts(); }; $('#zOut').onclick = () => { V.n = Math.round(V.n * 1.4); drawCharts(); };
}

// ------------------------------------------------------------------ calculator
const DEF_SPEC = { contract_size: 100, tick_size: 0.01, tick_value: 1, pip_size: 0.1, min_lot: 0.01, lot_step: 0.01, max_lot: 50, digits: 2 };
const spec = () => ({ ...DEF_SPEC, ...(S.market?.spec || {}), ...S.specEdit });
function position(i, s) {   // every amount comes from tick size and tick value, so digits do not matter
  const d = i.dir === 'BUY' ? 1 : -1, num = v => Number.isFinite(v) && v > 0;
  if (![i.balance, i.risk, i.entry, i.sl].every(num) || ![s.tick_size, s.tick_value, s.pip_size, s.lot_step, s.min_lot, s.contract_size].every(num)) return { error: 'fill' };
  const slDist = (i.entry - i.sl) * d; if (slDist <= 0) return { error: 'sl' };
  const tpDist = num(i.tp) ? (i.tp - i.entry) * d : null; if (tpDist !== null && tpDist <= 0) return { error: 'tp' };
  const perLot = x => (x / s.tick_size) * s.tick_value, target = (i.balance * i.risk) / 100, dec = Math.max(0, Math.min(8, Math.round(-Math.log10(s.lot_step))));
  const raw = target / perLot(slDist), auto = Math.min(s.max_lot || Infinity, Math.floor(raw / s.lot_step + 1e-9) * s.lot_step), below = auto < s.min_lot - 1e-12;   // always rounded down
  const lots = +(num(i.lot) ? i.lot : below ? s.min_lot : auto).toFixed(Math.max(dec, 2));
  return { lots, raw, below: below && !num(i.lot), manual: num(i.lot), target, risk: perLot(slDist) * lots, profit: tpDist === null ? null : perLot(tpDist) * lots, rr: tpDist === null ? null : tpDist / slDist,
    slPips: slDist / s.pip_size, tpPips: tpDist === null ? null : tpDist / s.pip_size, pipValue: perLot(s.pip_size) * lots, margin: num(i.lev) ? (lots * s.contract_size * i.entry) / i.lev : null };
}
function syncSpec() {
  const s = spec();
  $$('[data-spec]').forEach(e => { if (e !== document.activeElement) e.value = s[e.dataset.spec]; });
  $('#specNote').textContent = S.market?.spec?.contract_size ? t('specLive', { s: S.market.spec.broker_symbol || 'XAUUSD' }) : t('specDef');
  drawCalc();
}
function drawCalc() {
  const v = id => parseFloat($('#f-' + id).value), s = spec(), cur = S.market?.spec?.currency || 'USD', dir = $('#cDir .on').dataset.v, money = x => fmt(x) + ' ' + esc(cur);
  const r = position({ dir, balance: v('balance'), risk: v('risk'), entry: v('entry'), sl: v('sl'), tp: v('tp'), lev: v('lev'), lot: v('lot') }, s), out = $('#calcOut');
  if (r.error) { const side = (r.error === 'sl') === (dir === 'BUY') ? t('below') : t('above'); setHtml(out, r.error === 'fill' ? `<p class="mut">${esc(t('fillCalc'))}</p>` : `<div class="warn-line" style="margin:0">${esc(t(r.error + 'Side', { s: side, d: dir }))}</div>`); }
  else {
    const kv = (k, x, c = '') => `<div><small>${esc(k)}</small><b class="${c}">${x}</b></div>`, warn = [];
    if (r.below) warn.push(t('minLot', { x: r.raw.toFixed(4), m: s.min_lot })); else if (r.risk > r.target * 1.0001) warn.push(t('overRisk'));
    if (r.margin > v('balance')) warn.push(t('overMargin'));
    setHtml(out, `<small class="mut">${esc(t(r.manual ? 'lotManual' : 'lot'))}</small><p class="big gold">${r.lots.toFixed(2)} lot</p><div class="kv" style="margin-top:14px">${kv(t('riskAmt'), money(r.risk), 'dn')}${kv(t('target'), money(r.target))}${kv(t('profit'), r.profit === null ? '-' : money(r.profit), 'up')}${kv('Risk reward', r.rr === null ? '-' : '1 : ' + r.rr.toFixed(2))}${kv(t('slPips'), fmt(r.slPips, 1) + ' pips')}${kv(t('tpPips'), r.tpPips === null ? '-' : fmt(r.tpPips, 1) + ' pips')}${kv(t('pipVal'), money(r.pipValue))}${kv(t('margin'), r.margin === null ? '-' : money(r.margin))}</div>${warn.map(w => `<div class="warn-line">${esc(w)}</div>`).join('')}`);
  }
  const p = (v('pips') * s.pip_size) / s.tick_size * s.tick_value * v('plot'); $('#pipOut').textContent = Number.isFinite(p) ? fmt(p) + ' ' + cur : '-';
}
async function useSignal() {
  try { S.latest = (await api('/api/signal/latest' + q({ env: S.env }))).data; } catch { /* use the last known one */ }
  const s = S.latest?.buy || S.latest?.sell; if (!s) return toast(t('noSigUse'));
  $$('#cDir button').forEach(b => b.classList.toggle('on', b.dataset.v === s.direction));
  $('#f-entry').value = s.entry; $('#f-sl').value = s.stop_loss; $('#f-tp').value = s.tp1; drawCalc(); toast(t('filled'));
}

// ------------------------------------------------------------------ signals
const code = s => (s.environment === 'sample' ? 'DEMO-' : 'GQA-') + s.id.slice(0, 8).toUpperCase();
const pending = s => s.status === 'ACTIVE' && !(s.is_active ?? Date.parse(s.expires_at) > Date.now());
function tag(s) { const c = s.status === 'ACTIVE' ? (pending(s) ? 'amb' : 'act') : s.status === 'AMBIGUOUS' ? 'amb' : s.result_pips > 0 ? 'win' : s.result_pips < 0 ? 'loss' : ''; return `<span class="tag ${c}">${esc(pending(s) ? t('pending') : s.status)}</span>`; }
function left(v) { const s = Math.max(0, Date.parse(v) - Date.now()) / 1000, h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return h ? `${h}h ${m}m` : `${m}m`; }
function progress(s) {   // SL = 0, entry = 25, TP1 / TP2 / TP3 = 50 / 75 / 100, measured with the live closing price
  const m = S.market, k = liveStatus()[1]; if (!m || k !== 'live' || m.source !== s.environment) return '';
  const d = s.direction === 'BUY' ? 1 : -1, px = d > 0 ? +m.bid : +m.ask, L = [s.stop_loss, s.entry, s.tp1, s.tp2, s.tp3].map(Number); let p = 100;
  for (let i = 0; i < 4; i++) if ((px - L[i + 1]) * d < 0) { p = Math.max(0, (i + (px - L[i]) / (L[i + 1] - L[i])) * 25); break; }
  const pips = (px - L[1]) * d / s.pip_size;
  return `<div class="prog" data-p="${p.toFixed(1)}"><i style="width:${p}%;background:${p >= 25 ? C.buy : C.sell}"></i>${[25, 50, 75].map(x => `<b style="left:${x}%"></b>`).join('')}</div><div class="ends"><span>SL</span><span>ENTRY</span><span>TP1</span><span>TP2</span><span>TP3</span></div><div class="foot" style="margin:6px 0 10px"><span>${esc(t('price'))} ${fmt(px)}</span><b class="${cls(pips)}">${signed(pips)} pips</b></div>`;
}
function sigCard(s) {
  const lv = [['Entry', s.entry, 'gold'], ['SL', s.stop_loss, 'dn'], ['TP1', s.tp1, 'up'], ['TP2', s.tp2, 'up'], ['TP3', s.tp3, 'up']];
  const act = s.status === 'ACTIVE' && !pending(s), sb = s.score_breakdown || {}, wl = warns(sb.flags || 0);
  return `<div class="head" style="margin:0"><span class="badge ${s.direction}">${s.direction}</span><b>${esc(s.timeframe)}</b><span class="tag">${profileOf(s.timeframe)}</span><span style="flex:1"></span>${tag(s)}</div>
    <div class="levels">${lv.map((l, i) => `<div><small>${l[0]}${i > 1 && s.tp_hit >= i - 1 ? ' &#10003;' : ''}</small><b class="${l[2]}">${fmt(l[1])}</b></div>`).join('')}</div>
    ${act ? progress(s) : ''}<div class="score"><span class="mut">${esc(t('quality'))}</span><div class="bar"><i style="width:${+s.quality_score}%"></i></div><b>${+s.quality_score}/100</b></div>${sb.grade === undefined ? '' : `<div class="foot"><span>${esc(t('gradeW'))} <b class="${sb.grade ? 'up' : 'gold'}">${esc(gradeText(sb.grade))}</b></span><span>${passCount(sb.checks)}/10${sb.grade === 2 ? '' : ' - ' + esc(fails(sb.checks).slice(0, 3).join(', '))}</span></div>`}
    <div class="foot"><span>${esc(t('issued'))} ${esc(when(s.generated_at))}</span><span>${esc(t('expiry'))} ${esc(when(s.expires_at))}${act ? ` (${esc(t('left', { t: left(s.expires_at) }))})` : ''}</span><span>${esc(t('trend'))} ${esc(s.market_trend)}</span><span>RR 1:${+s.risk_reward}</span>${s.result_pips === null ? '' : `<b class="${cls(s.result_pips)}">${signed(s.result_pips)} pips</b>`}</div>${wl.length ? `<div class="warns">${wl.map(x => `<span>${esc(warnName(x))}</span>`).join('')}</div>` : ''}`;
}
const FILTERS = { all: {}, BUY: { direction: 'BUY' }, SELL: { direction: 'SELL' }, active: { state: 'active' }, expired: { state: 'expired' }, closed: { state: 'closed' } };
async function loadSignals(more) {
  const box = $('#sigList'), key = S.env + S.filter;
  if (loadSignals.key !== key) { loadSignals.key = key; S.sigs = []; box._h = null; setHtml(box, skeleton(4)); $('#sigMore').hidden = true; }
  try {
    const n = more ? S.sigs.length + 20 : Math.max(20, S.sigs.length);
    const [l, r] = await Promise.all([api('/api/signal/latest' + q({ env: S.env })), api('/api/signals' + q({ env: S.env, ...FILTERS[S.filter], limit: Math.min(n, 200) }))]);
    if (loadSignals.key !== S.env + S.filter) return;
    S.latest = l.data; S.sigs = r.signals; S.sigTotal = r.total; drawSignals();
  } catch (e) { if (!S.sigs.length) { setHtml($('#current'), ''); setHtml(box, stateBox(e.kind || 'server')); } }
}
function drawCurrent() {
  setHtml($('#current'), ['buy', 'sell'].map(k => { const s = S.latest?.[k], D = k.toUpperCase(); return `<div class="card sig">${s ? sigCard(s) : `<span class="badge ${D}">${D}</span><p class="none">${esc(t('noActive', { d: D }))}</p>`}</div>`; }).join(''));
}
function drawSignals() {
  drawCurrent();
  setHtml($('#sigList'), S.sigs.length ? S.sigs.map(row).join('') : stateBox('empty', t('none'), t('noneMsg')));
  $('#sigMore').hidden = S.sigs.length >= S.sigTotal || S.sigs.length >= 200;
}
function row(s) {
  const p = s.result_pips;
  return `<button class="row" data-id="${esc(s.id)}"><span class="d ${s.direction === 'BUY' ? 'up' : 'dn'}">${s.direction}</span><span class="m"><b>${esc(s.timeframe)} @ ${fmt(s.entry)}</b><small>${esc(when(s.generated_at))} &middot; ${+s.quality_score}/100${s.score_breakdown?.grade === undefined ? '' : ' &middot; ' + esc(gradeText(s.score_breakdown.grade))}</small></span><span class="r">${p === null ? '' : `<b class="${cls(p)}">${signed(p)}</b>`}${tag(s)}</span></button>`;
}
function openDetail(id) {
  const s = [...S.sigs, ...(S.hist || [])].find(x => x.id === id); if (!s) return;
  const L = [['Signal ID', code(s)], [t('result'), s.result_pips === null ? (s.status === 'AMBIGUOUS' ? 'AMBIGUOUS' : t('wait')) : `<span class="${cls(s.result_pips)}">${signed(s.result_pips)} pips</span>`, 1], ['Status', esc(pending(s) ? t('pending') : s.status), 1], [t('issued'), when(s.generated_at)], [t('expiry'), when(s.expires_at)], [t('closedAt'), when(s.closed_at)], [t('closeP'), fmt(s.close_price)],
    [t('mfe'), fmt(s.mfe_price)], [t('mae'), fmt(s.mae_price)], [t('peak'), fmt(s.peak_pips, 1)], ['Spread', s.spread_points + ' pt'], [t('cond'), s.market_condition], [t('session'), s.session], ['Broker', s.broker_symbol], ['UUID', s.id]];
  $('#detailBody').innerHTML = `<h2 style="margin-bottom:14px">${esc(code(s))}</h2>${s.environment === 'sample' ? '<p class="tag amb" style="display:inline-block;margin-bottom:10px">DEMO SAMPLE</p>' : ''}<div class="sig">${sigCard(s)}</div>${s.status === 'AMBIGUOUS' ? `<p class="note">${esc(t('ambNote'))}</p>` : ''}<dl class="dl">${L.map(([k, v, raw]) => `<dt>${esc(k)}</dt><dd>${raw ? v : esc(v)}</dd>`).join('')}</dl><h3>${esc(t('breakdown'))}</h3><dl class="dl" style="margin:0">${Object.entries({ trend: 20, structure: 20, momentum: 15, liquidity: 15, support_resistance: 10, volume: 10, volatility: 10 }).map(([k, m]) => `<dt>${esc(t('sbk')[k])}</dt><dd>${esc(s.score_breakdown?.[k] ?? '-')} / ${m}</dd>`).join('')}</dl><h3>${esc(t('setupT'))}</h3>${s.score_breakdown?.checks === undefined ? `<p class="note">${esc(t('notRec'))}</p>` : checkList(s.score_breakdown.checks) + `<p class="note">${esc(t('gradeNote'))}</p>`}`;
  $('#detail').showModal();
}

// ------------------------------------------------------------------ results
function rangeDates() {
  const today = dayKey(Date.now()), a = S.anchor || today;
  if (S.range === 'custom') return S.custom || { from: addDays(today, -29), to: today };
  if (S.range === 'day') return { from: a, to: a };
  if (S.range === 'week') { const w = (new Date(a + 'T00:00:00Z').getUTCDay() + 6) % 7, f = addDays(a, -w); return { from: f, to: addDays(f, 6) }; }
  const f = a.slice(0, 8) + '01', n = new Date(Date.UTC(+a.slice(0, 4), +a.slice(5, 7), 0)).getUTCDate(); return { from: f, to: a.slice(0, 8) + String(n).padStart(2, '0') };
}
async function loadResults(more) {
  const { from, to } = rangeDates(), key = S.env + from + to, today = dayKey(Date.now()), o = { day: 'numeric', month: 'short', year: 'numeric' };
  $('#rangeText').textContent = from === to ? dayText(from, { weekday: 'short', ...o }) : S.range === 'month' ? dayText(from, { month: 'long', year: 'numeric' }) : `${dayText(from, o)} - ${dayText(to, o)}`;
  $('#prev').hidden = $('#next').hidden = S.range === 'custom'; $('#next').disabled = to >= today; $('#custom').hidden = S.range !== 'custom';
  if (S.range === 'custom') { $('#d-from').value = from; $('#d-to').value = to; }
  if (loadResults.key !== key) { loadResults.key = key; S.hist = []; S.perf = null; S.ins = null; $('#insights').hidden = true; setHtml($('#hist'), skeleton(4)); $('#histMore').hidden = true; }
  try {
    const n = more ? S.hist.length + 20 : Math.max(20, S.hist.length), cf = S.range === 'day' ? addDays(from, -6) : from;
    const [p, d, r] = await Promise.all([api('/api/performance' + q({ env: S.env, from, to })), api('/api/performance/daily' + q({ env: S.env, from: cf, to })), api('/api/signals' + q({ env: S.env, from, to, limit: Math.min(n, 200) }))]);
    if (loadResults.key !== key) return;
    S.perf = p.data; S.days = d.data; S.hist = r.signals; S.histTotal = r.total; drawResults(cf, to, from); loadInsights(key, from, to);
  } catch (e) { if (!S.perf) { setHtml($('#hero'), stateBox(e.kind || 'server')); $('#insights').hidden = true; for (const i of ['#perfTiles', '#perfMore', '#hist', '#daysList']) setHtml($(i), ''); $('#pipsTotal').textContent = ''; drawDays([], []); } }
}
function drawResults(cf, to, from) {
  const o = S.perf.overall, h = $('#hero');
  if (!h.querySelector('[data-n]')) { h._h = null; setHtml(h, `<small>${esc(t('netPips'))}</small><p class="big" data-n="net"></p><div class="tri"><div><b data-n="tot"></b><small>${esc(t('totalSig'))}</small></div><div><b data-n="wr"></b><small>${esc(t('winRate'))}</small></div><div><b data-n="ts"></b><small>TP : SL</small></div></div>`); }
  const net = h.querySelector('[data-n=net]'); net.className = 'big ' + (o.closed ? cls(o.net_pips) : 'mut'); count(net, o.net_pips, 1);
  count(h.querySelector('[data-n=tot]'), o.total_signals, 0, v => fmt(v, 0)); h.querySelector('[data-n=wr]').textContent = o.win_rate === null ? '-' : fmt(o.win_rate, 1) + '%'; h.querySelector('[data-n=ts]').textContent = `${o.tp_hit} : ${o.sl}`;
  const map = new Map(S.days.map(d => [d.period, d])), list = []; for (let d = cf; d <= to && list.length < 400; d = addDays(d, 1)) list.push(d);
  drawDays(list, list.map(d => map.get(d)?.net_pips ?? 0), from);
  const done = S.days.filter(d => d.closed && d.period >= from);
  $('#pipsTotal').innerHTML = `<span class="${cls(o.net_pips)}">${signed(o.net_pips)} pips</span>`;
  setHtml($('#daysList'), done.length ? `<table><tr><th>${esc(t('day'))}</th><th>${esc(t('nClosed'))}</th><th>${esc(t('winRate'))}</th><th>Pips</th></tr>${[...done].reverse().map(d => `<tr><td>${esc(dayText(d.period, { weekday: 'short', day: '2-digit', month: 'short' }))}</td><td>${d.closed}</td><td>${fmt((100 * d.wins) / d.closed, 0)}%</td><td class="${cls(d.net_pips)}"><b>${signed(d.net_pips)}</b></td></tr>`).join('')}</table>` : '');
  const tile = (k, v, c) => `<div class="card"><b class="${c}">${v}</b><small>${esc(t(k))}</small></div>`;
  setHtml($('#perfTiles'), tile('totalSig', o.total_signals, '') + tile('tpHit', o.tp_hit, 'up') + tile('beT', o.be, 'gold') + tile('slHit', o.sl, 'dn'));
  const kv = (k, v, c = '') => `<div><small>${esc(TEXT[S.lang][k] ?? k)}</small><b class="${c}">${v}</b></div>`;
  const rows = [['BUY', S.perf.by_direction.BUY], ['SELL', S.perf.by_direction.SELL], ...TFS.map(f => [f, S.perf.by_timeframe[f]])].filter(x => x[1].closed);
  setHtml($('#perfMore'), `<div class="head"><h2>${esc(t('perf'))}</h2></div><div class="kv">${kv('TP1 / TP2 / TP3', `${o.tp1_hit} / ${o.tp2_hit} / ${o.tp3_hit}`, 'up')}${kv('pf', o.profit_factor === null ? '-' : fmt(o.profit_factor))}${kv('dd', fmt(o.max_drawdown_pips, 1) + ' pips')}${kv('avgP', signed(o.average_pips))}${kv('avgRR', o.average_risk_reward === null ? '-' : '1 : ' + fmt(o.average_risk_reward))}${kv('avgR', signed(o.average_r, 2))}${kv('exp', o.expired)}${kv('open', o.active)}${kv('amb', o.ambiguous)}</div>${rows.length ? `<table style="margin-top:14px"><tr><th>${esc(t('group'))}</th><th>${esc(t('nClosed'))}</th><th>${esc(t('winRate'))}</th><th>PF</th><th>Pips</th></tr>${rows.map(([n, x]) => `<tr><td>${n}</td><td>${x.closed}</td><td>${fmt(x.win_rate, 1)}%</td><td>${x.profit_factor === null ? '-' : fmt(x.profit_factor)}</td><td class="${cls(x.net_pips)}"><b>${signed(x.net_pips)}</b></td></tr>`).join('')}</table>` : ''}`);
  setHtml($('#hist'), S.hist.length ? S.hist.map(row).join('') : stateBox('empty', t('none'), t('noneMsg')));
  $('#histMore').hidden = S.hist.length >= S.histTotal || S.hist.length >= 200;
}
async function loadInsights(key, from, to) {   // separate request: an older server only hides this card
  let d = null; try { d = (await api('/api/insights' + q({ env: S.env, from, to }))).data; } catch { /* hidden below */ }
  if (loadResults.key !== key) return; S.ins = d; drawInsights();
}
function drawInsights() {
  const d = S.ins, el = $('#insights'); el.hidden = !d || !d.closed; if (el.hidden) return;
  const kv = (k, v, c = '') => `<div><small>${esc(t(k))}</small><b class="${c}">${v}</b></div>`, R = [['none', t('noTp'), '#93a3c8'], ['tp1', 'TP1', '#1e90ff'], ['tp2', 'TP2', '#ecbe50'], ['tp3', 'TP3', '#14f0a4']], g = d.groups, h = d.average_hold_minutes;
  const name = (dim, k) => (dim === 'grade' && k === 'BELOW A' ? t('belowA') : dim === 'warning' ? warnName(WARN.find(w => w[0] === k) || [k, k, k]) : k);
  const table = (dim, title) => (g[dim] ? `<table style="margin-top:14px"><tr><th>${esc(t(title))}</th><th>${esc(t('nClosed'))}</th><th>${esc(t('winRate'))}</th><th>R</th><th>Pips</th></tr>${g[dim].map(x => `<tr><td>${esc(name(dim, x.key))}</td><td>${x.closed}</td><td>${fmt(x.win_rate, 0)}%</td><td>${signed(x.average_r, 2)}</td><td class="${cls(x.net_pips)}"><b>${signed(x.net_pips)}</b></td></tr>`).join('')}</table>` : '');
  setHtml(el, `<div class="head"><h2>${esc(t('insTitle'))}</h2></div>${d.sample_ok ? '' : `<div class="banner" id="few" style="margin:0 0 14px">${esc(t('few', { n: d.closed, m: d.minimum_sample }))}</div>`}<div class="kv">${kv('expP', signed(d.expectancy_pips) + ' pips', cls(d.expectancy_pips))}${kv('expR', signed(d.expectancy_r, 3), cls(d.expectancy_r))}${kv('ci', d.expectancy_r_low === null ? '-' : `${signed(d.expectancy_r_low, 2)} / ${signed(d.expectancy_r_high, 2)} R`)}${kv('runW', d.max_consecutive_wins, 'up')}${kv('runL', d.max_consecutive_losses, 'dn')}${kv('hold', h === null ? '-' : span(h * 60))}${kv('freq', fmt(d.signals_per_day))}</div>
    <h3>${esc(t('reach'))}</h3><div class="dist">${R.map(([k, , c]) => (d.reached[k] ? `<i style="flex:${d.reached[k]};background:${c}"></i>` : '')).join('')}</div><div class="legend">${R.map(([k, n, c]) => `<span><i style="background:${c}"></i>${n} ${d.reached[k]} (${fmt(100 * d.reached[k] / d.closed, 0)}%)</span>`).join('')}</div>${table('profile', 'gProfile')}${table('grade', 'gGrade')}${g.grade ? `<p class="note">${esc(t('gradeNote'))}</p>` : ''}${table('session', 'gSession')}${table('regime', 'gRegime')}${table('spread', 'gSpread')}${table('checks', 'gChecks')}${table('warning', 'gWarning')}`);
}
let dayChart = null;
function drawDays(days, vals, from) {
  const st = $('#daysState'), empty = !vals.some(v => v !== 0) && !(S.days || []).some(d => d.closed);
  st.classList.toggle('on', empty); if (empty) setHtml(st, `<span class="mut">${esc(t('noDays'))}</span>`);
  if (!dayChart) dayChart = new Chart($('#c-days'), { type: 'bar', data: { labels: [], datasets: [{ data: [], borderRadius: 4, maxBarThickness: 30 }] }, options: { responsive: true, maintainAspectRatio: false, animation: calm ? false : { duration: 450 }, plugins: { legend: { display: false }, tooltip: { displayColors: false, callbacks: { label: c => signed(c.parsed.y) + ' pips' } } }, scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: C.mut, font: { size: 10 }, maxRotation: 0, autoSkipPadding: 8 } }, y: axis({ afterFit: undefined, grid: { color: c => (c.tick.value === 0 ? 'rgba(200,215,255,.45)' : C.line) } }) } } });
  dayChart.data.labels = days.map(d => dayText(d, { day: 'numeric', month: days.length > 10 ? undefined : 'short' }));
  dayChart.data.datasets[0].data = vals; dayChart.data.datasets[0].backgroundColor = vals.map((v, i) => (v >= 0 ? C.buy : C.sell) + (from && days[i] < from ? '55' : 'dd')); dayChart.update();
}

// ------------------------------------------------------------------ news
async function loadNews() {
  if (!S.news) setHtml($('#newsList'), skeleton(4));
  try { S.news = await api('/api/news'); drawNews(); } catch (e) { if (!S.news) setHtml($('#newsList'), stateBox(e.kind || 'server')); }
}
function drawNews() {
  const f = S.newsF, imp = ['all', 'high', 'medium', 'low'];
  setHtml($('#newsFilter'), `<button data-usd class="${f.usd ? 'on' : ''}">${esc(t('usdOnly'))}</button>` + imp.map(i => `<button data-imp="${i}" class="${f.impact === i ? 'on' : ''}">${esc(t(i))}</button>`).join(''));
  if (!S.news) return;
  if (S.news.status === 'NOT_CONNECTED') return setHtml($('#newsList'), stateBox('empty', 'NOT CONNECTED', t('newsNo')));
  const now = Date.now() / 1000, l = S.news.events.filter(e => (!f.usd || e.currency === 'USD') && (f.impact === 'all' || e.impact === f.impact)); let d = '';
  const val = (k, v, u) => `<span>${esc(t(k))} <b>${v === null ? '-' : esc(v) + (u && /^[%KMBT]$/.test(u) ? esc(u) : '')}</b></span>`;
  setHtml($('#newsList'), (S.news.stale ? `<div class="banner" style="margin:0 0 10px">${esc(t('newsStale'))}</div>` : '') + (l.map(e => { const k = dayKey(e.time * 1000), h = k !== d ? `<p class="day">${esc(dayText(k, { weekday: 'long', day: 'numeric', month: 'long' }))}</p>` : ''; d = k; return h + `<article class="ev ${e.time < now ? 'past' : ''}"><time>${esc(dt(e.time * 1000, { hour: '2-digit', minute: '2-digit' }))}</time><div class="t"><span class="imp ${e.impact}">${esc(e.currency)} ${esc(t(e.impact)).toUpperCase()}</span>${esc(e.title)}</div><div class="vals">${val('actual', e.actual, e.unit)}${val('forecast', e.forecast, e.unit)}${val('previous', e.previous, e.unit)}</div></article>`; }).join('') || stateBox('empty', t('newsNone'), t('noneMsg'))));
}

// ------------------------------------------------------------------ notifications (one per event, remembered on this device)
async function watch() {
  if (!S.api) return;
  let l; try { l = (await api('/api/signals' + q({ env: S.env, limit: 30 }))).signals; } catch { return; }
  const key = 'seen.' + S.env, seen = store.get(key, null), next = {};
  for (const s of l) {
    const was = seen?.[s.id]; next[s.id] = { st: s.status, tp: s.tp_hit };
    if (!seen) continue;                                           // first run: remember, do not flood
    const name = `XAUUSD ${s.timeframe} ${s.direction}`;
    if (!was) record(s, name, s.status === 'ACTIVE' ? `Entry ${fmt(s.entry)}` : s.status); else if (s.tp_hit > was.tp) record(s, name, `TP${s.tp_hit} HIT`); else if (was.st === 'ACTIVE' && s.status !== 'ACTIVE') record(s, name, `${s.status} ${s.result_pips === null ? '' : signed(s.result_pips) + ' pips'}`);
    if (!was && s.is_active && S.notif[s.direction]) notify(s.id + 'n', name, `Entry ${fmt(s.entry)}  SL ${fmt(s.stop_loss)}  TP1 ${fmt(s.tp1)}  (${s.quality_score}/100)`);
    if (was && s.tp_hit > was.tp && S.notif.TP) notify(s.id + 'tp' + s.tp_hit, name, `TP${s.tp_hit} HIT`);
    if (was && was.st === 'ACTIVE' && s.status === 'SL' && S.notif.SL) notify(s.id + 'sl', name, `SL ${signed(s.result_pips)} pips`);
    if (was && was.st === 'ACTIVE' && s.status === 'BE' && S.notif.BE) notify(s.id + 'be', name, 'BREAK EVEN');
  }
  store.set(key, next);
}
async function notify(tagId, title, body) {
  if (!S.notif.on || !('Notification' in window) || Notification.permission !== 'granted') return;
  const o = { body, tag: tagId, icon: 'icon.svg' };
  try { const reg = await navigator.serviceWorker?.getRegistration(); if (reg) await reg.showNotification(title, o); else new Notification(title, o); } catch { toast(title + ': ' + body); }
}
function drawNotifs() {
  $('#notifs').innerHTML = [['on', t('notifOn')], ['BUY', 'BUY'], ['SELL', 'SELL'], ['TP', 'Take profit'], ['SL', 'Stop loss'], ['BE', 'Break even']].map(([k, n]) => `<label><span>${esc(n)}</span><input type="checkbox" data-n="${k}" ${S.notif[k] ? 'checked' : ''}></label>`).join('');
}

// ------------------------------------------------------------------ system centre: status, notifications, errors
function record(s, title, text) { const l = store.get('events', []); l.unshift({ at: Date.now(), id: s.id, env: s.environment, title, text }); store.set('events', l.slice(0, 50)); store.set('unread', store.get('unread', 0) + 1); drawUnread(); if ($('#system').open) drawSystem(); }
function drawUnread() { const n = store.get('unread', 0), e = $('#unread'); e.hidden = !n; e.textContent = n > 9 ? '9+' : n; }
function logError(kind, text) { const l = store.get('errors', []), m = String(text).slice(0, 160); if (l[0]?.kind === kind && l[0].text === m && Date.now() - l[0].at < 60000) return; l.unshift({ at: Date.now(), kind, text: m }); store.set('errors', l.slice(0, 30)); }
// status rules: every line needs its own evidence, an open web page proves nothing
function monitor(d, err) {
  if (err) { const off = err === 'offline' ? 'DISCONNECTED' : err === 'unset' ? 'NOT CONNECTED' : 'ERROR'; return { api: off, dbs: 'NOT CONNECTED', bridge: 'NOT CONNECTED', mt4: 'NOT CONNECTED', priceF: 'NOT CONNECTED' }; }
  const now = Date.parse(d.server_now) / 1000, age = v => (v ? now - Date.parse(v) / 1000 : Infinity), beat = age(d.bridge?.received_at), rec = age(d.market?.received_at), tick = d.market ? now - d.market.tick_time : Infinity;
  const alive = Math.min(beat, rec) <= 150;
  return { api: 'CONNECTED', dbs: 'CONNECTED', bridge: alive ? 'CONNECTED' : beat === Infinity && rec === Infinity ? 'NOT CONNECTED' : 'DISCONNECTED',
    mt4: !alive ? 'NOT CONNECTED' : beat <= 150 ? (d.bridge.broker_connected ? 'CONNECTED' : 'DISCONNECTED') : tick <= 90 ? 'CONNECTED' : 'STALE DATA',
    priceF: tick === Infinity ? 'NOT CONNECTED' : tick <= 90 && rec <= 150 ? 'CONNECTED' : 'STALE DATA' };
}
const Sys = { tab: 'tStatus', d: null, err: null, old: false };
async function loadSystem() {
  try { Sys.d = (await api('/api/status')).data; Sys.err = null; Sys.old = false; }
  catch (e) {   // is it only this endpoint (older server), or everything?
    Sys.err = e.kind || 'server';
    if (Sys.err === 'server') try { const m = (await api('/api/market')).data; Sys.d = { server_now: m?.server_now || new Date().toISOString(), market: m && { received_at: m.received_at, tick_time: m.tick_time } }; Sys.err = null; Sys.old = true; } catch (x) { Sys.err = x.kind || 'server'; }
  }
  drawSystem();
}
function drawSystem() {
  $('#sysTabs').innerHTML = ['tStatus', 'tEvents', 'tErrors'].map(k => `<button data-sys="${k}" class="${k === Sys.tab ? 'on' : ''}" style="font-size:12px">${esc(t(k))}</button>`).join('');
  const el = $('#sysBody'), line = (k, small, right) => `<div class="mon"><span>${esc(k)}${small ? `<small>${esc(small)}</small>` : ''}</span>${right}</div>`;
  if (Sys.tab !== 'tStatus') {
    const ev = Sys.tab === 'tEvents', l = store.get(ev ? 'events' : 'errors', []); if (ev) { store.set('unread', 0); drawUnread(); }
    return setHtml(el, l.length ? l.map(x => line(ev ? x.title : x.kind, `${when(x.at)}${ev ? ' - ' + String(x.env).toUpperCase() : ' - ' + x.text}`, ev ? `<b>${esc(x.text)}</b>` : '')).join('') + `<button class="ghost more" data-act="${ev ? 'clearEvents' : 'clearErrors'}">${esc(t('clear'))}</button>` : stateBox('empty', t(ev ? 'noEvents' : 'noErrors'), t(ev ? 'noEventsMsg' : 'noErrorsMsg')));
  }
  if (!Sys.d && !Sys.err) return setHtml(el, skeleton(4));
  const d = Sys.err ? null : Sys.d, m = monitor(d, Sys.err), now = d && Date.parse(d.server_now), ago = v => (v ? t('ago', { t: span((now - Date.parse(v)) / 1000) }) : t('never')), b = d?.bridge, y = d?.day;
  const col = { CONNECTED: 'win', 'STALE DATA': 'amb', 'NOT CONNECTED': '', DISCONNECTED: 'loss', ERROR: 'loss' }, st = (k, s) => line(t(k), s, `<span class="tag ${col[m[k]]}" data-mon="${k}">${m[k]}</span>`), num = (k, v, bad) => line(t(k), '', `<b class="${bad && v > 0 ? 'gold' : ''}">${v ?? '-'}</b>`);
  const tx = d && [b?.received_at, d.market?.received_at].filter(Boolean).sort().at(-1);
  setHtml(el, (Sys.old ? `<div class="banner" style="margin:0 0 8px">${esc(t('oldApi'))}</div>` : '') + st('mt4', '') + st('bridge', b ? `v${b.version}` : '') + st('priceF', d?.market ? ago(new Date(d.market.tick_time * 1000).toISOString()) : '') + st('api', S.api.replace('https://', '')) + st('dbs', '')
    + (d ? line(t('lastTx'), '', `<b>${esc(ago(tx))}</b>`) : '') + (d && !Sys.old ? line(t('lastSig'), '', `<b>${esc(ago(d.last_signal_at))}</b>`) + line(t('lastRes'), '', `<b>${esc(ago(d.last_result_at))}</b>`) + num('queue', b?.queue, 1) + num('unset', d.unsettled, 1) + num('err24', y.errors, 1) + num('key401', y.refused_keys, 1) + num('dup24', y.duplicates) : '') + `<p class="note">${esc(t('upd'))}</p>`);
}

// ------------------------------------------------------------------ shell
function chips() {
  $('#tfs').innerHTML = TFS.map(f => `<button data-tf="${f}" class="${f === S.tf ? 'on' : ''}">${f}</button>`).join('');
  $('#layers').innerHTML = [['ema', 'EMA'], ['rsi', 'RSI'], ['macd', 'MACD'], ['sr', 'S/R'], ['sig', t('signals')]].map(([k, n]) => `<button data-layer="${k}" aria-pressed="${!!S.layers[k]}" class="${S.layers[k] ? 'on' : ''}">${esc(n)}</button>`).join('');
  $$('.envs').forEach(e => (e.innerHTML = [['live', 'LIVE'], ['demo', 'DEMO'], ['backtest', 'BACKTEST'], ['sample', 'DEMO SAMPLE']].map(([k, n]) => `<button data-env="${k}" class="${k === S.env ? 'on' : ''}">${n}</button>`).join('')));
  $('#sigFilter').innerHTML = [['all', t('all')], ['BUY', 'BUY'], ['SELL', 'SELL'], ['active', t('active')], ['expired', t('expired')], ['closed', t('closed')]].map(([k, n]) => `<button data-filter="${k}" class="${k === S.filter ? 'on' : ''}">${esc(n)}</button>`).join('');
  $('#range').innerHTML = ['day', 'week', 'month', 'custom'].map(k => `<button data-range="${k}" class="${k === S.range ? 'on' : ''}">${esc(t(k))}</button>`).join('');
}
function language() {
  document.documentElement.lang = S.lang; $('#lang').textContent = S.lang === 'ms' ? 'EN' : 'BM';
  $$('[data-i18n]').forEach(e => (e.textContent = t(e.dataset.i18n))); $$('[data-i18n-ph]').forEach(e => (e.placeholder = t(e.dataset.i18nPh))); $$('[data-i18n-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nLabel)));
  chips(); drawNotifs(); $$('*').forEach(e => { if (e._h !== undefined) e._h = null; });
}
const LOAD = { chart: loadCandles, calc: async () => drawCalc(), signal: loadSignals, results: loadResults, news: loadNews };
function refresh() { return LOAD[S.page](); }
function go() {
  const p = location.hash.slice(1); S.page = LOAD[p] ? p : 'chart';
  $$('.page').forEach(e => e.classList.toggle('on', e.id === 'p-' + S.page)); $$('#nav a').forEach(a => { const on = a.hash === '#' + S.page; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  scrollTo(0, 0); if (S.page === 'news') drawNews(); refresh();
}
function setEnv(v) { S.env = v; store.set('env', v); chips(); S.chartSigs = []; const h = $('#hero'); h._h = null; h.innerHTML = ''; refresh(); }
function openSettings() { $('#s-api').value = S.api; $('#s-code').value = S.code; $('#s-msg').textContent = ''; $('#settings').showModal(); }
async function saveSettings() {
  const u = $('#s-api').value.trim().replace(/\/+$/, ''), m = $('#s-msg');
  if (u && !/^https:\/\/[^\s/]+$/.test(u) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(u)) { m.textContent = t('badUrl'); return; }
  S.api = u; S.code = $('#s-code').value; store.set('api', u); store.set('code', S.code); S.market = null; S.candles = {}; S.news = null; loadSignals.key = loadResults.key = null;
  if (!u) { m.textContent = t('cleared'); drawMarket(); refresh(); return; }
  m.textContent = t('loading') + '...';
  try { const r = await fetch(u + '/api/health', { signal: AbortSignal.timeout(12000) }), j = await r.json(); m.textContent = j.ok ? t('saved') : t('savedWarn', { m: `database ${j.database}, bridge key ${j.bridge_key}` }); if (j.ok) { await api('/api/signal/latest' + q({ env: S.env })); } } catch (e) { m.textContent = t(e.kind === 'auth' ? 'errAuth' : 'errSrv'); }
  loadMarket(); refresh();
}
function events() {
  addEventListener('hashchange', go); addEventListener('online', () => { loadMarket(); refresh(); }); addEventListener('offline', () => { S.marketErr = 'offline'; drawMarket(); });
  $('#lang').onclick = () => { S.lang = S.lang === 'ms' ? 'en' : 'ms'; store.set('lang', S.lang); language(); drawMarket(); $('#hero').innerHTML = ''; if (S.news) drawNews(); refresh(); };
  $('#openSettings').onclick = openSettings; $('#s-save').onclick = saveSettings; $('#useSignal').onclick = useSignal; $('#sigMore').onclick = () => loadSignals(true); $('#histMore').onclick = () => loadResults(true);
  document.addEventListener('click', e => {
    const b = e.target.closest('button,[data-close]'); if (e.target.tagName === 'DIALOG') return e.target.close(); if (!b) return; const d = b.dataset;
    if ('close' in d) b.closest('dialog').close();
    if (d.act === 'system') { Sys.tab = 'tStatus'; $('#system').showModal(); drawSystem(); loadSystem(); }
    if (d.sys) { Sys.tab = d.sys; drawSystem(); } if (d.act === 'clearEvents') { store.set('events', []); drawSystem(); } if (d.act === 'clearErrors') { store.set('errors', []); drawSystem(); }
    if (d.act === 'settings') openSettings(); if (d.act === 'retry') { loadMarket(); refresh(); }
    if (d.tf) { S.tf = d.tf; store.set('tf', d.tf); V.end = null; V.hover = null; S.chartSigs = []; chips(); drawIntel(); if (S.candles[d.tf]?.length) { prepare(); drawCharts(); } loadCandles(); }
    if (d.layer) { S.layers[d.layer] = !S.layers[d.layer]; store.set('layers', S.layers); chips(); drawCharts(); }
    if (d.env) setEnv(d.env); if (d.filter) { S.filter = d.filter; chips(); loadSignals(); }
    if (d.range) { S.range = d.range; S.anchor = null; chips(); loadResults(); }
    if ('usd' in d) { S.newsF.usd = !S.newsF.usd; drawNews(); } if (d.imp) { S.newsF.impact = d.imp; drawNews(); }
    if (d.id) openDetail(d.id); if (b.parentElement?.id === 'cDir') { $$('#cDir button').forEach(x => x.classList.toggle('on', x === b)); drawCalc(); }
  });
  const move = n => { const { from, to } = rangeDates(); S.anchor = n < 0 ? addDays(from, -1) : addDays(to, 1); const today = dayKey(Date.now()); if (S.anchor > today) S.anchor = today; loadResults(); };
  $('#prev').onclick = () => move(-1); $('#next').onclick = () => move(1);
  for (const i of ['#d-from', '#d-to']) $(i).onchange = () => { const f = $('#d-from').value, o = $('#d-to').value; if (f && o) { S.custom = f <= o ? { from: f, to: o } : { from: o, to: f }; loadResults(); } };
  $('#calcForm').onsubmit = e => e.preventDefault(); $$('#calcForm input,#f-pips,#f-plot').forEach(e => (e.oninput = drawCalc));
  $$('[data-spec]').forEach(e => (e.oninput = () => { const v = parseFloat(e.value); if (v > 0) S.specEdit[e.dataset.spec] = v; else delete S.specEdit[e.dataset.spec]; store.set('spec', S.specEdit); drawCalc(); }));
  $('#notifs').onchange = async e => {
    const k = e.target.dataset.n; S.notif[k] = e.target.checked;
    if (k === 'on' && e.target.checked) { const p = 'Notification' in window ? await Notification.requestPermission() : 'denied'; if (p !== 'granted') { S.notif.on = false; toast(t('notifDenied')); } else store.set('seen.' + S.env, null); }
    store.set('notif', S.notif); drawNotifs(); watch();
  };
  chartGestures();
}
function every(ms, f, always) { setInterval(() => { if (always || !document.hidden) f(); }, ms); }
if (typeof document !== 'undefined') {
  setTimeout(() => $('#intro')?.remove(), calm ? 0 : 2000);
  addEventListener('error', e => logError('APP', e.message)); addEventListener('unhandledrejection', e => logError('APP', e.reason?.message || e.reason));
  language(); events(); drawUnread(); go(); loadMarket().then(() => { const e = $('#f-entry'); if (!e.value && S.market) { e.value = S.market.ask; drawCalc(); } }); watch();
  every(10000, () => { if ($('#system').open && Sys.tab === 'tStatus') loadSystem(); });
  every(5000, loadMarket); every(15000, () => { if (S.page !== 'news' && S.page !== 'calc') refresh(); }); every(30000, watch, true); every(600000, () => { if (S.page === 'news') loadNews(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { loadMarket(); refresh(); } });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
