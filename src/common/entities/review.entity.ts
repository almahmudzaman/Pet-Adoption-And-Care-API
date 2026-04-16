import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';      

@Entity('reviews')
export class Review {
    @PrimaryGeneratedColumn() 
    reviewId!: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    reviewer!: User;
    
    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    target!: User;   // seller or vet

    @Column({type: 'integer'}) 
    rating!: number;
    
    @Column({type: 'text'}) 
    comment!: string;
}