/* Generated questions for Endless mode (forge engine).
   Two small, safe generators: an object-snap concept table and a polar
   array spacing calculation. Everything else in Endless mode draws from
   the question bank. */
(function (F) {
  const { R, pick, fmt, mkOptions } = F.helpers;

  F.concepts([
    { domain: 'Draw with Accuracy', cert: 'ACU', diff: 2, facts: [
      { t: 'the Endpoint snap', d: 'snaps to the exact end of a line or arc' },
      { t: 'the Midpoint snap', d: 'snaps to the halfway point of a line or arc' },
      { t: 'the Center snap', d: 'snaps to the center point of a circle or arc' },
      { t: 'the Geometric Center snap', d: 'snaps to the centroid of a closed polyline or region' },
      { t: 'the Quadrant snap', d: 'snaps to the 0, 90, 180 and 270 degree points on a circle' },
      { t: 'the Perpendicular snap', d: 'snaps so the new segment meets an object at exactly 90 degrees' }
    ] }
  ], { stems: ['In AutoCAD, {term} is the one that'] });

  F.calc('polar-array-spacing', 'Basic Editing', 'ACU', 2, () => {
    const n = pick([4, 5, 6, 8, 9, 10, 12]);
    const ans = 360 / n;
    const o = mkOptions(fmt(ans) + ' degrees', [
      fmt(360 / (n + 1)) + ' degrees',
      fmt(360 / (n - 1)) + ' degrees',
      fmt(180 / n) + ' degrees',
      fmt(ans * 2) + ' degrees'
    ]);
    return { q: 'A polar array fills a full 360 degrees with ' + n + ' items. What is the angle between neighboring items?', ...o,
             explanation: 'Angle between items = fill angle / number of items = 360 / ' + n + ' = ' + fmt(ans) + ' degrees.' };
  });
})(FORGE);
