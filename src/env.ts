import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_APP_HOSTNAME: { public: true, static: true },
	PUBLIC_WSS_PATH: { public: true, static: true },
	PUBLIC_API_URL: { public: true, static: true },
	PUBLIC_KB_DEMO_TARGET_URI: { public: true, static: true },
	PUBLIC_KB_TARGET_URI: { public: true, static: true },
	PUBLIC_LOG_LEVEL: { public: true, static: true }
});
