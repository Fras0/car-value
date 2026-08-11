var dbConfig = {
    synchronize: false,
    migrations: ['migrations/*.js'],
    cli: {
        migrationsDir: 'migrations'
    },

}

switch (process.env.NODE_ENV || 'development') {
    case 'development':
        Object.assign(dbConfig, {
            type: 'better-sqlite3',
            database: 'db.sqlite',
            entities: ['**/*.entity.js'],
        });
        break;

    case 'test':
        Object.assign(dbConfig, {
            type: 'better-sqlite3',
            database: 'test.sqlite',
            entities: ['**/*.entity.ts'],
            synchronize: true,  // <-- Automatically builds tables when test.sqlite is recreated
            migrationsRun: true // <-- Runs migrations if you rely on migration files in tes
        });
        break;

    case 'production':
        Object.assign(dbConfig, {
            type: 'postgres',
            url: process.env.DATABASE_URL,
            entities: ['**/*.entity.ts'],
            migrationsRun: true,
            ssl: {
                rejectUnauthorized: false
            }
        });
        break;

    default:
        throw new Error('Unknown environment');
}

module.exports = dbConfig;