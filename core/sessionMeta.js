// ============================================
// Faceless XD - SESSION METADATA
// DEVELOPED BY Faceless
// ============================================

export function setMeta(number, data) {
  const old = global.sessionMeta.get(number) || {};

  global.sessionMeta.set(number, {
    ...old,
    ...data
  });
}
