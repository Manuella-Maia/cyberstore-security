import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    // 1. Configuração da MPA (Multi-Page Application)
    build: {
        rollupOptions: {
            input: {
                // Liste aqui todos os arquivos HTML de entrada do seu projeto
                main: resolve(__dirname, 'index.html'),
                login: resolve(__dirname, 'login.html'),
                ameacas: resolve(__dirname, 'ameacas.html'),
                malware: resolve(__dirname, 'malware.html'),
                permissoes: resolve(__dirname, 'permissoes.html'),
                gestao_riscos: resolve(__dirname, 'gestao-riscos.html'),
                // Se tiver subpastas, use assim:
                // contato: resolve(__dirname, 'contato/index.html'),
            },
        },
    },

    // 2. Configuração dos Testes (Vitest)
    test: {
        environment: 'jsdom', // Simula o navegador (window, document)
        globals: true,        // Permite usar describe, it, expect sem importar em todo arquivo
        setupFiles: './vitest.setup.js', // Carrega configurações extras antes dos testes
        include: ['tests/**/*.{test,spec}.{js,ts}'], // Onde procurar os testes
    },
});
