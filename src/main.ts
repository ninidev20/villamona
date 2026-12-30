import { mount } from 'svelte';
import App from './interfaz/App.svelte';
import './estilo.css';
mount(App, { target: document.getElementById('app')! });
/** Si a una página abierta le falta un pedazo porque ya salió otra versión, se abre de nuevo sola, una vez por minuto como mucho. Al irse guarda la partida. */
Object.assign(globalThis, { __falta: async (k: string) => {
	try {
		const t = await (await fetch(location.pathname, { cache: 'no-store' })).text();
		if (!t.includes('</html>') || t.includes(k) || Date.now() - Number(sessionStorage.getItem('nini.casas.renueva') ?? 0) < 60000) return;
		sessionStorage.setItem('nini.casas.renueva', String(Date.now())); location.reload();
	} catch { /* sin conexión: se vuelve a pedir el pedazo */ }
} });
