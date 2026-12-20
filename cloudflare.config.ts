import { defineConfig } from 'cf/config';
import { serviceId } from './service.mjs';
export default defineConfig({worker:{name:"gptenv-util-"+serviceId,compatibilityDate:'2026-12-18',entrypoint:'./worker.mjs'}});
