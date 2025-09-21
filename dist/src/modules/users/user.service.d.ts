import { PrismaService } from '../../infra/database/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.schemas';
export declare class UserService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(payload: CreateUserDto): Promise<{
        id: string;
        email: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getById(id: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    list(): Promise<any>;
    update(id: string, payload: UpdateUserDto): Promise<{
        id: string;
        email: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<void>;
}
