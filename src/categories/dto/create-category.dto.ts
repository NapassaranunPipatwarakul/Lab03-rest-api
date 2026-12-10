import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCategoryDto {
    @IsString()
    @IsNotEmpty({ message: 'ชื่อหมวดหมู่ต้องไม่เป็นค่าว่าง' })
    name: string;

    @IsOptional()
    @IsString()
    description?: string;
}