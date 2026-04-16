import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";   
import { User } from "./user.entity";
import { Pet } from "./pet.entity";
@Entity('consultations')
export class Consultation {
    @PrimaryGeneratedColumn() 
    consultationId!: number;
    
    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    vet!: User;
    
    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    adopter!: User;
    
    @ManyToOne(() => Pet, { nullable: true }) pet?: Pet;
    
    @Column() scheduledAt!: Date;
    
    @Column({ type: 'varchar', length: 50, default: 'PENDING' }) status!: string;
    
    @Column({ type: 'text', nullable: true }) notes!: string;
}