/*
  Reconoce automáticamente las visitas del dueño, sin tener que marcar cada dispositivo.

  Punto de partida (visitas "seguras"):
    - las marcadas como tuyas (yo): panel abierto en este navegador o link "Marcar este navegador",
    - las de dispositivos marcados con "Soy yo" (ownerVids).

  A partir de ahí:
    1) Una visita es tuya si llegó desde la MISMA IP que una visita segura, con menos de VENTANA de diferencia.
       (Antel cambia la IP de tu casa cada algunas horas, por eso se usa una ventana y no una IP fija.)
    Los dispositivos marcados con "No es mío" en el panel (notOwnerVids) nunca se reconocen solos.
    2) Un dispositivo (vid) que coincidió así en 2 o más IPs distintas se toma como tuyo en todo el período
       (por ejemplo, tu celular en el wifi de tu casa en días distintos).
*/
const VENTANA = 3 * 3600e3;

function reconocerPropias(visitas, duenos = new Set(), ventana = VENTANA, noDuenos = new Set()) {
  const segura = (v) => Boolean(v.yo) || duenos.has(v.vid);
  const tiempos = new Map(); // ip -> [ms de visitas seguras]
  for (const v of visitas) {
    if (!segura(v) || !v.ip) continue;
    if (!tiempos.has(v.ip)) tiempos.set(v.ip, []);
    tiempos.get(v.ip).push(new Date(v.ts).getTime());
  }
  const cerca = (ip, t) => (tiempos.get(ip) || []).some((x) => Math.abs(x - t) <= ventana);

  const porIp = new Set(); // visitas reconocidas por IP
  const ipsDeVid = new Map(); // vid -> IPs en que coincidió
  for (const v of visitas) {
    if (segura(v) || noDuenos.has(v.vid) || !v.ip || !cerca(v.ip, new Date(v.ts).getTime())) continue;
    porIp.add(v);
    if (!ipsDeVid.has(v.vid)) ipsDeVid.set(v.vid, new Set());
    ipsDeVid.get(v.vid).add(v.ip);
  }
  const vidsPropios = new Set([...ipsDeVid].filter(([, ips]) => ips.size >= 2).map(([vid]) => vid));

  return (v) => segura(v) || porIp.has(v) || vidsPropios.has(v.vid);
}

module.exports = { reconocerPropias, VENTANA };
