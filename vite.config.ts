import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ✅ Без tailwindcss/vite — он не нужен для Tailwind 3.x
export default defineConfig({
  plugins: [react()],
});
