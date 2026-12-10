import { Column, Entity, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Category } from '../categories/category.entity';

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    name: string;

    @Column('double precision')
    price: number;

    @Column('int', { default: 0 })
    stock: number;

    @Column({ default : true })
    isActive: boolean;

    @Column({ name: 'category_id' })
    categoryId: number;
    
    @ManyToOne(() => Category, (category) => category.products, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'category_id' })
    category: Category;
}