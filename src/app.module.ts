import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdoptersModule } from './adopters/adopters.module';
import { VetsModule } from './vets/vets.module';
import { SellersModule } from './sellers/sellers.module';
import { PetsModule } from './pets/pets.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '768728',
      database: 'Pet-adoption-and-care',
      entities: [__dirname + '/common/entities/*.entity{.ts,.js}'],
      synchronize: true,
      logging: true,
    }),
    AdoptersModule,
    PetsModule,
    SellersModule,
    VetsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
