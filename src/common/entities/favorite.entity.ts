import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { Pet } from './pet.entity';


@Entity('favorites')
export class Favorite {
    @PrimaryGeneratedColumn() 
    favoriteId!: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' }) 
    adopter!: User;

    @ManyToOne(() => Pet, { onDelete: 'CASCADE' }) 
    pet!: Pet;
}