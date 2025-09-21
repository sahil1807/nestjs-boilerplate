"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("vitest/config");
exports.default = (0, config_1.defineConfig)({
    test: {
        globals: true,
        environment: 'node',
        include: ['src/**/*.spec.ts', 'test/**/*.spec.ts'],
        setupFiles: ['test/setup.ts'],
        coverage: {
            provider: 'v8',
            reportsDirectory: './coverage',
        },
    },
});
//# sourceMappingURL=vitest.config.js.map