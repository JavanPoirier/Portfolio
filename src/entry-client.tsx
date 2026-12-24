import { hydrate, render } from '@solidjs/web';
import App from './App';

const root = document.getElementById('root')!;
// Builds are prerendered; the dev server starts from an empty page.
if (root.firstElementChild) hydrate(() => <App />, root);
else render(() => <App />, root);
