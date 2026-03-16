// category.entity.ts
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Todo } from 'src/todo/entities/todo.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
} from 'typeorm';

@ObjectType()
@Entity()
export class Category {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  name: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  color?: string;

  @Field(() => [Todo], { nullable: true })
  @ManyToMany(() => Todo, (todo) => todo.categories)
  todos: Todo[];

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;
}
