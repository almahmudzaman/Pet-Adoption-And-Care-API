import { Test, TestingModule } from '@nestjs/testing';
import { AdoptersController } from './adopters.controller';

describe('AdoptersController', () => {
  let controller: AdoptersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdoptersController],
    }).compile();

    controller = module.get<AdoptersController>(AdoptersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
