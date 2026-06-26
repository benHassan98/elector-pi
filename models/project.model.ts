import { Entity, PrimaryColumn, Column, ManyToOne } from "typeorm";
import { User } from "./user.model.js";

@Entity()
export class Project {

  @PrimaryColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ name: "user_id" })
  @ManyToOne((_) => User, {
    createForeignKeyConstraints: false,
    eager: false
  })
  user: User;

  @Column({ type: "enum", enum: ["ACTIVE", "DONE"], default: "ACTIVE" })
  status: "ACTIVE" | "DONE";

}

