import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
    @IsString()
    @IsNotEmpty({ message: 'ชื่อสินค้าต้องไม่เป็นค่าว่าง' })
    name: string;

    @IsNumber()
    @Min(0, { message: 'ราคาต้องไม่ต่ำกว่า 0' })
    price: number;

    @IsInt({ message: 'จำนวนสต็อกต้องเป็นจำนวนเต็ม' })
    @Min(1, { message: 'จำนวนสต็อกต้องเป็นจำนวนเต็มบวก' })
    stock: number;

    @IsInt()
    @Min(1)
    categoryId: number;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}