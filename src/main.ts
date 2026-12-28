import { mount } from 'svelte';
import App from './interfaz/App.svelte';
import './estilo.css';
mount(App, { target: document.getElementById('app')! });
