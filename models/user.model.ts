import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity()
export class User {

  @PrimaryColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ type: "enum", enum: ["ADMIN", "MEMBER"], default: "MEMBER" })
  role: "MEMBER" | "ADMIN";

}
