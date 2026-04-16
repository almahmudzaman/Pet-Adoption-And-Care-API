import { join } from 'path';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';
import { Pet } from './pet.entity';
@Entity('adoption_applications')
export class AdoptionApplication {
    @PrimaryGeneratedColumn() 
    applicationId!: number;
    
    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    @JoinColumn({ name: 'adopterId' })
    adopter!: User;
    
    @ManyToOne(() => Pet, { onDelete: 'CASCADE'})
    @JoinColumn({ name: 'petId' }) 
    pet!: Pet;
    
    @Column({ type: 'text', default: 'pending' }) 
    applicationStatus!: string;
    
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }) 
    applicationDate!: Date;
    
    @Column( { type: 'text' } ) 
    message!: string;
}