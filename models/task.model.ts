import { Entity, PrimaryColumn, Column, ManyToOne } from "typeorm";
import { Project } from "./project.model.js";

@Entity()
export class Task {

  @PrimaryColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ name: "project_id" })
  @ManyToOne((_) => Project, {
    createForeignKeyConstraints: false,
    eager: false
  })
  project: Project;

  @Column({ type: "enum", enum: ["HIGH", "MID", "LOW"] })
  priority: "HIGH" | "MID" | "LOW";

  @Column({ type: "enum", enum: ["PENDING", "IN_PROGRESS", "DONE"] })
  status: "PENDING" | "IN_PROGRESS" | "DONE";

  @Column({ name: "due_date", type: "timestamp" })
  dueDate: Date

}


