import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  paymentId!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount!: number;

  @Column({ type: 'enum', enum: ['ADOPTION_FEE', 'CONSULTATION'] })
  paymentType!: 'ADOPTION_FEE' | 'CONSULTATION';

  @Column({ type: 'enum', enum: ['PENDING', 'COMPLETED', 'FAILED'] })
  paymentStatus!: 'PENDING' | 'COMPLETED' | 'FAILED';

  @Column({ type: 'text' })
  referenceId!: string;

  @ManyToOne(() => User, (user) => user.userId)
  user!: User;

  @CreateDateColumn({ type: 'timestamp' })
  paymentDate!: Date;

}