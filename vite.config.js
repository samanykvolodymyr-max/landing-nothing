import vituum from 'vituum';
import pugPlugin from '@vituum/vite-plugin-pug';
import pug from 'pug';
import path from 'path';
import fs from 'fs';

const dataPath = path.resolve(import.meta.dirname, 'src/data/landing.json');
const readData = () => JSON.parse(fs.readFileSync(dataPath, 'utf8'));

export default {
  base: '/landing-nothing/',
  build: {
    assetsInlineLimit: 0
  },
  plugins: [
    {
      name: 'pug-dev-server',
      configureServer(server) {
        server.watcher.add(path.resolve(import.meta.dirname, 'src/**/*.pug'));
        server.watcher.add(dataPath);
        server.watcher.on('change', (file) => {
          if (file.endsWith('.pug') || file.endsWith('landing.json')) {
            server.ws.send({ type: 'full-reload' });
          }
        });

        server.middlewares.use(async (req, res, next) => {
          const cleanUrl = (req.url || '').split('?')[0];
          if (cleanUrl === '/landing-nothing/' || cleanUrl === '/landing-nothing' || cleanUrl === '/') {
            try {
              const rawHtml = pug.renderFile(
                path.resolve(import.meta.dirname, 'src/pages/index.pug'),
                {
                  basedir: path.resolve(import.meta.dirname, 'src'),
                  data: readData()
                }
              );
              const html = await server.transformIndexHtml(req.url, rawHtml);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html');
              res.end(html);
              return;
            } catch (e) {
              next(e);
              return;
            }
          }
          next();
        });
      }
    },
    vituum({
      imports: {
        filenamePattern: {
          '+.css': [],
          '+.scss': []
        }
      }
    }),
    pugPlugin({
      root: './src',
      globals: {
        data: readData()
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets')
    }
  }
};
