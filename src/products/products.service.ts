import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/category.entity';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private readonly productsRepo: Repository<Product>,
        @InjectRepository(Category)
        private readonly categoriesRepo: Repository<Category>
    ) {}

    async create(dto: CreateProductDto): Promise<Product> {
        const category = await this.categoriesRepo.findOneBy({ id: dto.categoryId });
        if (!category) throw new NotFoundException(`ไม่พบหมวดหมู่ id ${dto.categoryId}`);
        const product = this.productsRepo.create(dto);
        return this.productsRepo.save(product);    
    }

    findAll(): Promise<Product[]> {
        return this.productsRepo.find({ relations: {category: true}, order: { id: 'ASC' } });
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.productsRepo.findOne({
            where: { id },
            relations: { category: true }
        });
        if (!product) throw new NotFoundException(`ไม่พบสินค้า id ${id}`);
        return product;
    }

    async update(id: number, dto: UpdateProductDto): Promise<Product> {
        const product = await this.productsRepo.findOneBy({id});
        if (!product) throw new NotFoundException(`ไม่พบสินค้า id ${id}`)
        if (dto.categoryId !== undefined){
            const category = await this.categoriesRepo.findOneBy({ id: dto.categoryId });
            if (!category) throw new NotFoundException(`ไม่พบหมวดหมู่ id ${dto.categoryId}`);
    }
    Object.assign(product, dto);
    return this.productsRepo.save(product);
    }

    async remove(id: number) {
        const product = await this.productsRepo.findOneBy({id});
        if (!product) throw new NotFoundException(`ไม่พบสินค้า id ${id}`);
        await this.productsRepo.remove(product);
        return { deleted: true, id};
    }

    async adjustStock(id: number, dto: AdjustStockDto): Promise<Product> {
        const result = await this.productsRepo
            .createQueryBuilder()
            .update(Product)
            .set({ stock: () => 'stock + :qty' })
            .where('id = :id AND stock + :qty >= 0',{ id, qty: dto.quantity })
            .execute();

        if (result.affected === 0) {
            const exists = await this.productsRepo.findOneBy({ id });
            if (!exists) throw new NotFoundException(`ไม่พบสินค้า id ${id}`);
            throw new BadRequestException('สต็อกสินค้าไม่เพียงพอ');
        }
        return this.findOne(id);
    }
}
