import type { CreateUserDto, UpdateUserDto } from './dto/user.schemas';
import { UserService } from './user.service';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    create(body: CreateUserDto): Promise<{
        id: string;
        email: string;
        name: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    list(): Promise<any>;
    get(id: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    update(id: string, body: UpdateUserDto): Promise<{
        id: string;
        email: string;
        name: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    remove(id: string): Promise<{
        id: string;
    }>;
}
