import{ Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('availabilities')
export class Availability {
  @PrimaryGeneratedColumn()
  availabilityId!: number;

  @Column({ type: 'varchar', length: 10})
  dayOfWeek!: string; // e.g., 'MONDAY'

  @Column({ type: 'time' })
  startTime!: string;

  @Column({ type: 'time' })
  endTime!: string;

  @Column({ default: false })
  isBlocked!: boolean;

  @ManyToOne(() => User, (user) => user.userId)
  vet!: User;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}