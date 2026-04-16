import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('messages')
export class Message {
    @PrimaryGeneratedColumn() 
    messageId!: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    sender!: User;

    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    receiver!: User;

    @Column({ type: 'text' }) 
    content!: string;

    @Column({ default: false }) 
    isRead!: boolean;
}