import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { text } from 'stream/consumers';

@Entity('pets')
export class Pet {
    @PrimaryGeneratedColumn() 
    petId!: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    seller!: User;

    @Column({ type: 'text' }) name!: string;
    
    @Column({ type: 'text' }) species!: string;
    
    @Column({ type: 'text' }) breed!: string;
    @Column({ type: 'integer' }) age!: number;
    
    @Column({ type: 'text' }) gender!: string;
    
    @Column({ type: 'text' }) description!: string;
    
    @Column({ type: 'simple-array' }) images!: string[];
    
    @Column({ default: 'AVAILABLE' }) status!: string;
}