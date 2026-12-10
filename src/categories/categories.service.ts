import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category)
        private readonly categoriesRepo: Repository<Category>, 
    ) {}

    async create(dto: CreateCategoryDto): Promise<Category> {
        const dup = await this.categoriesRepo.findOneBy({ name: dto.name });
        if (dup) throw new ConflictException('ชิ่อหมวดหมู่นี้มีอยู่แล้ว');
        const category = this.categoriesRepo.create(dto);
        return this.categoriesRepo.save(category);    
    }

    findAll(): Promise<Category[]> {
        return this.categoriesRepo.find({ order: { id: 'ASC' } });
    }

    async findOne(id: number): Promise<Category> {
        const category = await this.categoriesRepo.findOneBy({ id });
        if (!category) throw new NotFoundException(`ไม่พบหมวดหมู่ id ${id}`);
        return category;
    }
    
    async getSummary() {
        const rows = await this.categoriesRepo
            .createQueryBuilder('category')
            .leftJoin('category.products', 'product')
            .select('category.id', 'categoryId')
            .addSelect('category.name', 'categoryName')
            .addSelect('COUNT(product.id)', 'productCount')
            .addSelect('COALESCE(SUM(product.price * product.stock), 0)', 'totalStockValue')
            .groupBy('category.id')
            .addGroupBy('category.name')
            .orderBy('category.id', 'ASC')
            .getRawMany();

        return rows.map((row) => ({
            categoryId: Number(row.categoryId),
            categoryName: row.categoryName,
            productCount: Number(row.productCount),
            totalStockValue: Number(row.totalStockValue),
        }));
    }
}
