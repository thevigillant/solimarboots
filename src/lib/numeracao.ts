/**
 * Número brasileiro aproximado a partir do comprimento do pé em centímetros.
 * Arredonda para cima: bota apertada é pior do que bota com meio número de folga.
 */
export function numeroPelaMedida(cm: number): number | null {
  if (!Number.isFinite(cm) || cm < 20 || cm > 32) return null;
  return Math.ceil((5 * cm + 28) / 4);
}
