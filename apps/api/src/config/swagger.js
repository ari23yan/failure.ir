import swaggerJSDoc from 'swagger-jsdoc';
import env from './env.js';

const options = {
    definition: {
        openapi: '3.0.3',

        info: {
            title: 'failure.ir API',
            version: '1.0.0',
            description: 'API documentation for failure.ir',
        },

        servers: [
            {
                url: `http://localhost:${env.PORT}`,
                description: 'Local development',
            },
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },

    apis: [
        './src/routes/*.js',
        './src/controllers/*.js',
    ],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;