import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Настройки Vite: подключаем React и открываем сайт в браузере при запуске
export default defineConfig({
  plugins: [react()],
  server: { open: true },
});
