"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadEnvironment = loadEnvironment;
const dotenv_flow_1 = require("dotenv-flow");
function loadEnvironment() {
    (0, dotenv_flow_1.config)({
        default_node_env: 'development',
        silent: true,
    });
}
//# sourceMappingURL=env.loader.js.map