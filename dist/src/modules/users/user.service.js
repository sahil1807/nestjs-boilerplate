"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const prisma_service_1 = require("../../infra/database/prisma.service");
const user_schemas_1 = require("./dto/user.schemas");
let UserService = class UserService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(payload) {
        const passwordHash = (0, crypto_1.createHash)('sha256')
            .update(payload.password)
            .digest('hex');
        const user = await this.prisma.user.create({
            data: {
                email: payload.email,
                name: payload.name ?? null,
                passwordHash,
            },
        });
        return user_schemas_1.userSchema.parse(user);
    }
    async getById(id) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user) {
            throw new common_1.NotFoundException(`User ${id} not found`);
        }
        return user_schemas_1.userSchema.parse(user);
    }
    async list() {
        const users = await this.prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return users.map((user) => user_schemas_1.userSchema.parse(user));
    }
    async update(id, payload) {
        await this.getById(id);
        const user = await this.prisma.user.update({
            where: { id },
            data: {
                email: payload.email,
                name: payload.name ?? null,
                ...(payload.password
                    ? {
                        passwordHash: (0, crypto_1.createHash)('sha256')
                            .update(payload.password)
                            .digest('hex'),
                    }
                    : {}),
            },
        });
        return user_schemas_1.userSchema.parse(user);
    }
    async remove(id) {
        await this.getById(id);
        await this.prisma.user.delete({ where: { id } });
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UserService);
//# sourceMappingURL=user.service.js.map