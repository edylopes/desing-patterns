import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        globals: true, // habilita uso de describe, it, expect globalmente
        environment: 'node',
        // ambiente para Node.js
    },
});
