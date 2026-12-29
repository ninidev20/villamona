// Villamona vivirá en ninidev20.dev/villamona, con el mismo esquema que Pumzaka, Noctara, Aevora y Myria: la página
// y las salas en línea (`servidor/sala.ts`). NADA DE ESTO ESTÁ PUBLICADO: publicarlo espera el visto bueno de NiniDev20.
// Workers Builds: build `bun run build:cf`, deploy `bunx cf deploy`.
import { bindings, defineConfig, exports } from 'cf/config';
import * as entrypoint from './servidor/sala.ts' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: 'villamona',
		entrypoint,
		compatibilityDate: '2026-12-01',
		assets: { runWorkerFirst: ['/villamona/sala/*', '/villamona/plaza', '/villamona/plaza/*'] },
		exports: { Casa: exports.durableObject({ storage: 'sqlite' }), Plaza: exports.durableObject({ storage: 'sqlite' }), Puerta: exports.durableObject({ storage: 'sqlite' }) },
		env: {
			ASSETS: bindings.assets(),
			CASAS: bindings.durableObject({ worker: 'villamona', exportName: 'Casa' }),
			PLAZAS: bindings.durableObject({ worker: 'villamona', exportName: 'Plaza' }),
			PUERTA: bindings.durableObject({ worker: 'villamona', exportName: 'Puerta' })
		},
		triggers: [
			{ type: 'fetch', pattern: 'ninidev20.dev/villamona', zone: 'ninidev20.dev' },
			{ type: 'fetch', pattern: 'ninidev20.dev/villamona/*', zone: 'ninidev20.dev' }
		]
	}
});
