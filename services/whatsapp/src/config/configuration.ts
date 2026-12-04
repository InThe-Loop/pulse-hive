import * as Joi from 'joi';

export const environmentValidationSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
    PORT: Joi.number().default(4004),
    META_APP_SECRET: Joi.string().min(1).required(),
    META_WEBHOOK_VERIFY_TOKEN: Joi.string().min(1).required(),
    META_GRAPH_API_VERSION: Joi.string().pattern(/^v[0-9.]+$/).default('v23.0'),
    DB_SERVICE_URL: Joi.string().uri().required(),
    INTERNAL_SERVICE_KEY: Joi.string().min(1).required(),
});
