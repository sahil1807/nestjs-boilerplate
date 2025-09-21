"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var CleanupJob_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CleanupJob = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
let CleanupJob = CleanupJob_1 = class CleanupJob extends bullmq_1.WorkerHost {
    logger = new common_1.Logger(CleanupJob_1.name);
    async process(job) {
        if (job.name !== 'cleanup') {
            return;
        }
        this.logger.log(`Running cleanup for scope=${job.data.scope}`);
    }
};
exports.CleanupJob = CleanupJob;
exports.CleanupJob = CleanupJob = CleanupJob_1 = __decorate([
    (0, bullmq_1.Processor)('maintenance')
], CleanupJob);
//# sourceMappingURL=cleanup.job.js.map