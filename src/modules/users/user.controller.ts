import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ZodValidationPipe } from '../../common/pipes/zod-validation.pipe';
import type { CreateUserDto, UpdateUserDto, UserDto } from './dto/user.schemas';
import {
  userResponseSchema,
  createUserSchema,
  updateUserSchema,
} from './dto/user.schemas';
import { UserService } from './user.service';

function toResponse(user: UserDto) {
  return userResponseSchema.parse({
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  });
}

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(
    @Body(new ZodValidationPipe(createUserSchema)) body: CreateUserDto,
  ) {
    const user = await this.userService.create(body);
    return toResponse(user);
  }

  @Get()
  async list() {
    const users = await this.userService.list();
    return users.map((user) => toResponse(user));
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const user = await this.userService.getById(id);
    return toResponse(user);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateUserSchema)) body: UpdateUserDto,
  ) {
    const user = await this.userService.update(id, body);
    return toResponse(user);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.userService.remove(id);
    return { id };
  }
}
