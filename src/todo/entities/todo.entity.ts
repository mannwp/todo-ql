// todo.entity.ts
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Category } from 'src/category/category.entity';
import { TodoPriority, TodoStatus } from 'src/enums';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';

@ObjectType()
@Entity()
export class Todo {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  title: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  description: string;

  @Field(() => TodoStatus)
  @Column({ type: 'enum', enum: TodoStatus, default: TodoStatus.PENDING })
  status: TodoStatus;

  @Field(() => TodoPriority)
  @Column({ type: 'enum', enum: TodoPriority, default: TodoPriority.MEDIUM })
  priority: TodoPriority;

  @Field({ nullable: true })
  @Column({ nullable: true, type: 'timestamp' })
  dueDate: Date;

  @Field(() => [Category], { nullable: true })
  @ManyToMany(() => Category, (cat) => cat.todos)
  @JoinTable() // ← only on this (owning) side
  categories: Category[]; // ← plural, array

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;
}
