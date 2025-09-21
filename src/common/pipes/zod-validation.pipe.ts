import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import type { ZodSchema } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodSchema) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    const result = this.schema.safeParse(value);

    if (!result.success) {
      const issues = result.error.issues.map(
        (issue) => `${issue.path.join('.') || metadata.data}: ${issue.message}`,
      );
      throw new BadRequestException({
        message: 'Validation failed',
        errors: issues,
      });
    }

    return result.data;
  }
}
