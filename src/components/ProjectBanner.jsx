import { accentRgb } from '../data/projectAccents';
import ProjectDiagram from './projectDiagrams';

/**
 * Banner do projeto: grade técnica + esquema, na cor do acento.
 *
 * Mora fora do Portfolio porque o card e o modal desenham o mesmo banner em
 * alturas diferentes — daí `className` no lugar de altura fixa.
 *
 * `scope` entra no id do <pattern>: o card e o modal do mesmo projeto
 * coexistem no documento, e dois <pattern id="grid-siem"> fariam o segundo
 * apontar para o primeiro (id repetido é documento inválido, e `url(#…)`
 * resolve sempre no primeiro).
 */
export default function ProjectBanner({ id, className = 'h-32', scope = 'card' }) {
  const rgb = accentRgb(id);
  const patternId = `grid-${scope}-${id}`;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 100% at 50% 0%, rgba(${rgb},0.16) 0%, var(--bg-inset) 68%)`,
      }}
      aria-hidden="true"
    >
      {/* Grade técnica de fundo */}
      <svg className="absolute inset-0 h-full w-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M 22 0 L 0 0 0 22" fill="none" stroke={`rgb(${rgb})`} strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* O esquema no lugar do chip de ícone: os dois juntos diriam a mesma
          coisa duas vezes, e o desenho é o que diferencia um card do outro. */}
      <div className="relative flex h-full w-full items-center justify-center p-4">
        <ProjectDiagram id={id} rgb={rgb} />
      </div>

      {/* Fio de acento na base do banner */}
      <span
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${rgb},0.6), transparent)` }}
      />
    </div>
  );
}
