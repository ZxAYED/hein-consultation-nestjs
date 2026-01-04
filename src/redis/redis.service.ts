import { ConfigService } from '@nestjs/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  
  constructor(private readonly configService: ConfigService) {}
  private client: Redis;

  onModuleInit() {
    const redisUrl = this.configService.get<string>('REDIS_URL');

    this.client = new Redis(redisUrl as string);

    this.client.on('connect', () => {
      console.log('Redis client connected');
    });

    this.client.on('error', (err) => {
      console.error('Redis error', err);
    });
  }

  getClient(): Redis {
    return this.client;
  }

  async onModuleDestroy() {
    await this.client.quit();
    console.log('Redis client disconnected');
  }
}
