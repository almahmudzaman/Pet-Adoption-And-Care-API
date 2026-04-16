import{ Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn} from 'typeorm';
@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    userId!: number;

    @Column()
    name!: string;

    @Column( { type: 'enum', enum: ['ADMIN', 'ADOPTER', 'SELLER', 'VET'] , default: 'ADOPTER' } )
    role!: 'ADMIN' | 'ADOPTER' | 'SELLER' | 'VET' ;

    @Column()
    gender!: string;

    @Column()
    age!: number;

    @Column()
    address!: string;
        
    @Column()
    phone!: string;

    @Column({ unique: true })
    email!: string;

    @Column() 
    password!: string;

    @Column({ type: 'bytea', nullable: true })
    profilePic!: Buffer;

    @Column({ nullable: true })
    profilePicUrl!: string;

    @Column({ nullable: true })
    profilePicType!: string;

    @Column({ nullable: true })
    profilePicSize!: number;

    @Column({ default: true })
    isActive!: boolean;

    @Column({ default: false, nullable: true })
    emailVerified!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

}