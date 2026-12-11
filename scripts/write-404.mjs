// Ship a real 404.html built from the app shell: copy the production
// index.html (with hashed assets) so unknown paths still boot the app
// and render the header + NotFound message instead of a blank page.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
