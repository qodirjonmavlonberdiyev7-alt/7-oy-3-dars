import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: "auth"})
export class Auth  {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    username: string;

    @Column()
    email:string;

    @Column()
    password: string;

    @Column({default: 0})
    otp: string;

    @Column({type: "bigint"})
    otpTime: number;

    @CreateDateColumn()
    createdAt: Date;
}
