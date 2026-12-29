<script lang="ts">
	// Los dibujitos de la pesca, en cuadritos: el pez, la mano que jala o suelta, y por qué se fue.
	import type { Pez } from '../../nucleo/oficios/pesca';
	let { que, t = 48, pez = null }: { que: string; t?: number; pez?: Pez | null } = $props();
	const N = '#33214f', B = '#fff7e6', S = '#f0b88c', R = '#ef3f6b', H = '#2fa9c6';
	const PEZ = ['................', '................', '......####......', '....##aaaa##...#', '...#aaaaaaaa#.#c', '..#aa.#aaaaaa#cc', '.#aaa##aaaacaccc', '.#aaaaaaaccaaccc', '.##bbbbbaaaacccc', '..#bbbbbbbbb#.cc', '...#bbbbbbb#..#c', '....##bbb##....#', '......###.......', '................'];
	const LARGO = ['................', '......###.......', '.....#ccc#......', '....#cccc##....#', '..##aaaaaaa##.#c', '.#aa.#aaaaaaa#cc', '#aaaa##aaaaaaacc', '#######aaaaaaacc', '..#bbbbbbbaaa#cc', '...##bbbbbb##.#c', '.....######....#', '................', '................', '................'];
	const GLOBO = ['.....#.##.#.....', '....########....', '..##aaaaaaaa##..', '.#aaaaaaaaaaaa#.', '##aa.#aaaaaaaa##', '#aaa##aaaaacaa#c', '#aaaaaaaaaccaacc', '##aaaaaaaacca#cc', '#bbbbbbbbaaaaa#c', '#bbbbbbbbbbbaa#.', '##bbbbbbbbbbb##.', '..##bbbbbbbb##..', '....########....', '.....#.##.#.....'];
	const PLANO = ['................', '................', '.......##.......', '.....##aa##.....', '...##aaaaaa##...', '.##aa.#aa.#aa##.', '#aaaaaaaaaaaaaa#', '##aaaaaaaaaaaa##', '..##aaaaaaaa##..', '....##bbbb##....', '......#cc#......', '.......#c#......', '........#c#.....', '.........##.....'];
	const COSA = ['................', '...######.......', '...#cccc#.......', '...#aaaa#.......', '...#aaaa#.......', '...#aaaa#.......', '...#aaaa#.......', '...#aaaaa###....', '...#aaaaaaaa##..', '...#aaaaaaaaaa#.', '...#aaaaaaaaaa#.', '...#cccccccccc#.', '...############.', '................'];
	const D: Record<string, string[]> = {
		jala: ['................', '...##...........', '..#ss#..........', '..#ss#..........', '..#ss###........', '..#ss#ss##......', '.##ss#ss#s#.....', '#s#ssssss#s#..g.', '#ssssssssss#.ggg', '.#sssssssss#..g.', '..#ssssssss#..g.', '...#ssssss#...g.', '...#ssssss#.....', '...########.....'],
		suelta: ['.....##.........', '..###ss#........', '.#ss#ss##....g..', '.#ss#ss#s#...g..', '.#ss#ss#s#...g..', '.#ss#ss#s#..ggg.', '.#ssssss#s#..g..', '##sssssss#s#....', '#s#ssssssss#....', '#ssssssssss#....', '.#sssssssss#....', '..#sssssss#.....', '...#ssssss#.....', '...########.....'],
		lanza: ['...........###..', '.........##...#.', '.......##......#', '.....##........#', '...##..........w', '..#...........rr', '.#............rr', '#............www', '................', 'hhhhhhhhhhhhhhhh', '..nnnnnn....h...', '.nnnnnnnn.n.....', '..nnnnnn...hh...', 'hhhhhhhhhhhhhhhh'],
		espera: ['.......#........', '.......#........', '......###.......', '.....#rrr#......', '.....#rrr#......', '.....#www#......', 'hhhhh#www#hhhhhh', '......###.......', '..hh......hhh...', '................', '....nnnn........', '...nnnnnn.n.....', '....nnnn...n....', 'hhhhhhhhhhhhhhhh'],
		toca: ['..r....r....r...', '...r...r...r....', '.....#####......', '....#rrrrr#.....', 'hhhh#wwwww#hhhhh', '.....#####......', '.......#........', '.....nnnnn......', '....n.nnnnn..n..', '....nnnnnnnnn...', '.....nnnnn...n..', '................', '...hh.....hhh...', 'hhhhhhhhhhhhhhhh'],
		tarde: ['.....#####......', '...##wwwww##....', '..#wwww#wwww#...', '..#wwww#wwww#...', '..#wwww#wwww#...', '..#wwww###ww#...', '..#wwwwwwwww#...', '...##wwwww##....', '.....#####......', '..........nnnn.n', '.r.r.....nnnnnn.', '..r.....n.nnnn.n', '.r.r............', 'hhhhhhhhhhhhhhhh'],
		roto: ['................', '#...............', '.##.............', '...##....r......', '.....##.r.r.....', '.......#........', '......r.........', '........r.##....', '.......r....##..', '..............##', '..nnnn..........', '.nnnnnn.n.......', '..nnnn...n......', 'hhhhhhhhhhhhhhhh'],
		flojo: ['#...............', '#...............', '.#..............', '.#...........#..', '..#.........#.#.', '..##......##..#.', '....######....#.', '.............##.', '............#...', '................', '....nnnn.n......', '...nnnnnn.......', '..n.nnnn.n......', 'hhhhhhhhhhhhhhhh']
	};
	const dib = $derived(que === 'pez' ? (pez?.forma === 'largo' ? LARGO : pez?.forma === 'globo' ? GLOBO : pez?.forma === 'plano' ? PLANO : pez?.forma === 'cosa' ? COSA : PEZ) : (D[que] ?? PEZ));
	const hex = (n: number) => `#${n.toString(16).padStart(6, '0')}`, C = $derived({ '#': N, a: hex(pez?.cuerpo[0] ?? 0x8fb4d9), b: hex(pez?.cuerpo[1] ?? 0xeaf3f7), c: hex(pez?.cuerpo[2] ?? 0x4a6f9c), s: S, w: B, r: R, h: H, n: '#1f6f8c', g: que === 'suelta' ? '#fff' : '#1c8a4a' } as Record<string, string>);
	const trazos = $derived(Object.keys(C).map((k) => ({ k, d: dib.map((f, y) => [...f].map((q, x) => (q === k ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('') })).filter((q) => q.d));
</script>
<svg width={t} height={(t * 14) / 16} viewBox="0 0 16 14" shape-rendering="crispEdges" aria-hidden="true">{#each trazos as q (q.k)}<path d={q.d} fill={C[q.k]} />{/each}</svg>
<style>svg { flex: none; display: block; }</style>
