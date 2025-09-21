import { loadEnvironment } from '../src/config/env.loader';

loadEnvironment();
process.env.NODE_ENV = 'test';
