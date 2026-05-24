import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import { HealthController } from '../src/presentation/health/health.controller';

describe('Health (integration)', () => {
  it('should resolve health controller response', async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    const controller = moduleFixture.get(HealthController);
    expect(controller.check()).toEqual({ status: 'ok' });
  });
});
