import { copyFileSync, cpSync, existsSync } from 'node:fs';
copyFileSync('index.html', '../web/index.html'); copyFileSync('style.css', '../web/island.css'); if (existsSync('tpl')) cpSync('tpl', '../web/tpl', { recursive: true });
