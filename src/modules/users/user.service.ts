import { Injectable, NotFoundException } from '@nestjs/common';
import { createHash } from 'crypto';
import { PrismaService } from '../../infra/database/prisma.service';
import { CreateUserDto, UpdateUserDto, userSchema } from './dto/user.schemas';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(payload: CreateUserDto) {
    const passwordHash = createHash('sha256')
      .update(payload.password)
      .digest('hex');

    const user = await this.prisma.user.create({
      data: {
        email: payload.email,
        name: payload.name ?? null,
        passwordHash,
      },
    });

    return userSchema.parse(user);
  }

  async getById(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }

    return userSchema.parse(user);
  }

  async list() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return users.map((user) => userSchema.parse(user));
  }

  async update(id: string, payload: UpdateUserDto) {
    await this.getById(id);

    const user = await this.prisma.user.update({
      where: { id },
      data: {
        email: payload.email,
        name: payload.name ?? null,
        ...(payload.password
          ? {
              passwordHash: createHash('sha256')
                .update(payload.password)
                .digest('hex'),
            }
          : {}),
      },
    });

    return userSchema.parse(user);
  }

  async remove(id: string) {
    await this.getById(id);
    await this.prisma.user.delete({ where: { id } });
  }
}
