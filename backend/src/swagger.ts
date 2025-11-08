import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import { Express } from 'express'
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API',
            description: "API endpoints for a Testing documented on swagger",
            contact: {
                name: "Abha Rani",
                email: "abharani0507@gmail.com",
                url: "https://github.com/abharanirocks/"
            },
            version: '1.0.0',
        },
        servers: [
            {
                url: "http://localhost:8070/",
                description: "Local server"
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                }
            }
        },
        security: [{
            bearerAuth: []
        }],
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            }
        }
    },
    security: [{
        bearerAuth: []
    }],
    // looks for configuration in specified directories
    apis: ['./src/routes/*.ts', './src/models/*.ts'],
}
const swaggerSpec = swaggerJsdoc(options)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function swaggerDocs(app: Express, PORT: number) {
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
    app.get('/docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json')
        res.send(swaggerSpec)
    })
}
export default swaggerDocs