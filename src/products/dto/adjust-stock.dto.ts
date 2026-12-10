import { IsInt } from 'class-validator';

export class AdjustStockDto {
    @IsInt({ message: 'จำนวนที่ปรับต้องเป็นจำนวนเต็ม'})
    quantity: number;
}