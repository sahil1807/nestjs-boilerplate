import { config as loadEnv } from 'dotenv-flow';

/**
 * Loads environment variables using dotenv-flow so multiple .env.* files are supported.
 */
export function loadEnvironment(): void {
  loadEnv({
    default_node_env: 'development',
    silent: true,
  });
}
