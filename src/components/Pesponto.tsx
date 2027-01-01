/** Borda com o recorte do cano de uma bota texana e duas linhas de pesponto. */
export default function Pesponto({ className = "" }: { className?: string }) {
  const curva = (y: number) => `M0 ${30 + y}C430 ${36 + y} 560 ${70 + y} 720 ${150 + y}C880 ${70 + y} 1010 ${36 + y} 1440 ${30 + y}`;
  const linha = { fill: "none", stroke: "var(--color-cafe)", strokeWidth: 2.5, strokeDasharray: "9 6", vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg viewBox="0 0 1440 152" preserveAspectRatio="none" aria-hidden className={`block h-16 w-full sm:h-36 ${className}`}>
      <path d={`${curva(0)}V0H0Z`} fill="var(--color-ouro)" />
      <g className="costurar">
        <path d={curva(-16)} {...linha} />
        <path d={curva(-27)} {...linha} />
      </g>
    </svg>
  );
}
