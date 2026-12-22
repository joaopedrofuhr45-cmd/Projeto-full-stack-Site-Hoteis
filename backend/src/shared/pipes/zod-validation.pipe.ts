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

    // Mensagem legível: ela aparece direto na tela do usuário.
    throw new BadRequestError(result.error.errors.map(err => err.message).join('; '));
  }
}
