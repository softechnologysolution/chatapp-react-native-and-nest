import { BadRequestException, Injectable } from '@nestjs/common';
import sharp from 'sharp';

@Injectable()
export class AttachmentsService {
  validateFile(file: Express.Multer.File) {
    const maxMb = Number(process.env.UPLOAD_MAX_FILE_SIZE_MB ?? 25);
    if (file.size > maxMb * 1024 * 1024) throw new BadRequestException(`File must be under ${maxMb}MB`);
    return true;
  }

  async generateThumbnail(buffer: Buffer) {
    return sharp(buffer).resize(320, 320, { fit: 'inside' }).webp({ quality: 75 }).toBuffer();
  }
}
