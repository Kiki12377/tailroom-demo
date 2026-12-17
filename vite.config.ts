import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import path from 'path';

// TailRoom 演示版：纯前端静态站，相对路径适配 GitHub Pages 项目站
export default defineConfig({
  base: './',
  plugins: [react(), svgr({ svgrOptions: { icon: true, exportType: 'named', namedExport: 'ReactComponent' } })],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
