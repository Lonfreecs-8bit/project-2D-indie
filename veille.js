// Se cacher, sans affichage : une ronde, une averse qui couvre les pas, des cachettes. Unités : cellules et millisecondes.
export const VUE = 66, OUIE = 95, CYCLE = 11000, FORTE = 6000;   // l'averse dure 6 s sur 11
const VITESSE = 17, DOUTE = 420;
export const ronde = (conf) => ({ x: conf.garde[1] - 60, dir: -1, pause: 0, t: 0, vu: 0, prises: 0 });
// Chaque échec allonge l'averse : le joueur passe toujours.
export const averse = (v) => v.t % CYCLE < Math.min(CYCLE - 1500, FORTE + v.prises * 1500);
export const cachee = (conf, x, marche) => !marche && conf.cachettes.some((c) => Math.abs(c - x) <= 9);
export const visible = (v, x) => { const d = (x - v.x) * v.dir; return d >= -4 && d <= VUE; };

export function garder(v, conf, { x, marche, dur = false }, dt) {
  const t = v.t + dt, abri = cachee(conf, x, marche), ecart = Math.abs(x - v.x);
  let { dir, pause } = v, gx = v.x, vu = v.vu;
  if (marche && !averse(v) && ecart < OUIE && !visible(v, x)) { dir = Math.sign(x - gx) || dir; pause = 1600; }   // un bruit : il se retourne
  if (pause > 0) pause -= dt;
  else {
    gx += dir * VITESSE * (dur ? 1.25 : 1) * dt / 1000;
    const [a, b] = conf.garde;
    if (gx <= a || gx >= b) { gx = Math.min(b, Math.max(a, gx)); dir = -dir; pause = 1200; }
  }
  const n = { ...v, x: gx, dir, pause, t };
  vu = !abri && visible(n, x) ? vu + dt : 0;
  return { ...n, vu, pris: vu >= DOUTE };
}
export const reprendre = (v, conf) => ({ ...ronde(conf), prises: v.prises + 1 });

// Où un joueur prudent irait : dernière cachette sûre, puis la suivante quand l'averse couvre et que la ronde s'éloigne. Sert au robot.
export function prudence(v, conf, x, but) {
  const cible = [...conf.cachettes.filter((c) => c > x + 9), but][0], ici = cachee(conf, x, false) || x < conf.garde[0] - VUE;
  const duree = (cible - x) / 30 * 1000, reste = Math.min(CYCLE - 1500, FORTE + v.prises * 1500) - (v.t % CYCLE);
  const loin = v.dir > 0 ? (v.x > cible + 6 || v.x < x - 6 && false) : v.x < x - 4;
  if (!ici) return 1;
  return averse(v) && reste > duree + 150 && loin && v.pause <= 0 ? 1 : 0;
}
