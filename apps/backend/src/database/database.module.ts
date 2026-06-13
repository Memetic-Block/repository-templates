import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExampleController } from './example.controller';
import { ExampleEntity } from './example.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('POSTGRES_HOST', 'localhost'),
        port: config.get<number>('POSTGRES_PORT', 5432),
        username: config.get('POSTGRES_USER', 'app'),
        password: config.get('POSTGRES_PASSWORD', 'app'),
        database: config.get('POSTGRES_DB', 'app'),
        entities: [ExampleEntity],
        // Auto-create the schema from entities. Defaults on outside production;
        // DB_SYNCHRONIZE overrides it (compose.full.yml sets it true so the demo
        // works without migrations). Switch to migrations in real projects.
        synchronize:
          config.get('DB_SYNCHRONIZE', String(config.get('NODE_ENV') !== 'production')) === 'true',
      }),
    }),
    // Makes the ExampleEntity repository injectable into ExampleController.
    TypeOrmModule.forFeature([ExampleEntity]),
  ],
  controllers: [ExampleController],
})
export class DatabaseModule {}
