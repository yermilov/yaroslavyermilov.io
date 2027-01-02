// Looks into a check or a watcher that is running and says who waits for whom, without stopping it for more than a moment.
import { readFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
const HELP = `node tools/peek.mjs PID [EXPRESSION.js]     PID is the node process of a running tools/cross.mjs or any script that holds a Game in a variable g
(cross.mjs plays in a process of its own: pgrep -P PID gives it)
Without a file: those who stand, 40 at most, with the one each waits for and the game's own count of his waiting, which begins anew at a
red light and in a queue: 0 s does not mean that he has just come. A file is run as a script and its last value printed
(an object needs brackets round it: ({ cars: g.traffic.length })); it sees the variables of the function that
holds g, and has five seconds. A process of your own only: it opens the debugger of that process on 127.0.0.1:9229 and leaves it open.`;
const [pid, file] = process.argv.slice(2), stop = m => { console.error(m); process.exit(2); }, rest = ms => new Promise(r => setTimeout(r, ms));
if (!pid || pid === '--help' || pid === '-h') { console.log(HELP); process.exit(pid ? 0 : 2); } if (!/^[1-9]\d{0,8}$/.test(pid)) stop('the first word is the number of a process');
const WHO = `(() => { const name = b => !b ? '-' : b.tram ? b.tram.kind + b.tram.id : b.line !== undefined ? b.kind + b.id : b.id !== undefined ? 'car' + b.id : (b.kind || 'somebody') + ' at ' + (b.x || 0).toFixed(0) + ',' + (b.z || 0).toFixed(0);
  const all = [...g.traffic, ...g.rolling].filter(o => Math.abs(o.v || 0) < .1).sort((a, b) => (b.wait || 0) - (a.wait || 0));
  return (g.t / 60).toFixed(1) + ' min, ' + g.traffic.length + ' cars, ' + g.rolling.length + ' trams and buses, ' + all.length + ' stand' + (all.length > 40 ? ', the first 40:' : '') + '\\n' + all.slice(0, 40).map(o => name(o) + ' ' + o.x.toFixed(0) + ',' + o.z.toFixed(0) + ' wait ' + (o.wait || 0).toFixed(0) + ' s' + (o.why ? ', ' + o.why : '') + (o.block ? ', stands before ' + name(o.block) : '')).join('\\n'); })()`;
let ask = WHO; if (file) try { ask = readFileSync(file, 'utf8'); } catch (e) { stop(e.message); } // before the pause: nothing that can fail or wait belongs into it
let kind = ''; try { kind = execFileSync('ps', ['-p', pid, '-o', 'comm='], { encoding: 'utf8' }).trim(); } catch { stop(`no process ${pid}`); } if (!/(^|\/)node$/.test(kind)) stop(`${pid} is ${kind} and not node: the signal would end it`);
const list = async () => { try { return await (await fetch('http://127.0.0.1:9229/json/list')).json(); } catch { return null; } };
if (!await list()) { process.kill(+pid, 'SIGUSR1'); for (let i = 0; i < 40 && !await list(); i++) await rest(250); }
const at = (await list())?.[0]; if (!at) stop('its debugger did not open'); const ws = new WebSocket(at.webSocketDebuggerUrl); await new Promise((r, no) => { ws.onopen = r; ws.onerror = no; });
let n = 0, paused; const wait = new Map(), held = new Promise(r => { paused = r; }); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) wait.get(d.id)?.(d); else if (d.method === 'Debugger.paused') paused(d.params); };
const send = (method, params = {}) => Promise.race([new Promise(r => { wait.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }), rest(15e3).then(() => { throw new Error(`no answer to ${method}`); })]);
const whose = (await send('Runtime.evaluate', { expression: 'process.pid', returnByValue: true })).result?.result?.value; if (whose !== +pid) { ws.close(); stop(`the debugger on 9229 is that of ${whose} and not of ${pid}: end that one first`); }
let out = null, wrong = ''; try { await send('Debugger.enable'); await send('Debugger.pause'); const { callFrames } = await Promise.race([held, rest(15e3).then(() => { throw new Error('it did not pause'); })]);
  for (const f of callFrames) { const on = expression => send('Debugger.evaluateOnCallFrame', { callFrameId: f.callFrameId, expression, returnByValue: true, timeout: 5000 }); if ((await on('typeof g === "object" && !!g?.traffic')).result?.result?.value !== true) continue; const a = await on(`(v => typeof v === 'string' ? v : JSON.stringify(v, null, 1) ?? String(v))(eval(${JSON.stringify(ask)}))`); /* made into text in there, so that the five seconds cover that too */ if (a.error) wrong = a.error.message; else out = a.result; break; }
} catch (e) { wrong = e.message; } finally { await send('Debugger.resume').catch(() => {}); await send('Debugger.disable').catch(() => {}); ws.close(); }
if (wrong) stop(wrong); if (!out) stop('nobody on the stack holds a game in g'); if (out.exceptionDetails) stop(out.exceptionDetails.exception?.description || 'the expression failed or took over five seconds');
console.log(out.result.value); process.exit(0);
