import { DataSource } from 'typeorm';
import { env } from '../../config/env';

export const AppDataSourse = new DataSource({
    type: 'postgres',
    url: env.databaseUrl,
    synchronize: false,
    logging: true,
    entities: ['src/db/entities/**/*.ts'],
    migrations: ['src/db/migrations/**/*.ts'],
    subscribers: [],
});
