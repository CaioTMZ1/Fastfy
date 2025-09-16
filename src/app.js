import Fastify from "fastify";
import {prisma} from './db.js';
import bookRoutes from "./routes/books.js";

export function buildApp() {
    const app = Fastify ({ logger: true});

    //Deixa o Prisma disponível no Fastify
    app.decorate('prisma', prisma);
    
    // Rotas
    app.register(bookRoutes);

    // Fecha o Prisma ao encerrar o app
    app.addHook('onClose', async (instance) => {
        await instance.prisma.$disconect();
    });

    return app;
    
}



