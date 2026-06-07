import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';
import { ZodSchema } from 'zod';
import { BadRequestError } from '../errors/bad-request.error';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema) {}

  transform(value: any, metadata: ArgumentMetadata) {
    const result = this.schema.safeParse(value);
    if (result.success) {
      return result.data;
    }

    const errors = result.error.errors.map(err => ({
      path: err.path.join('.'),
      message: err.message,
    }));

    throw new BadRequestError(`Dados inválidos: ${JSON.stringify(errors)}`);
  }
}
