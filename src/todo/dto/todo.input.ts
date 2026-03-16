// dto/create-user.input.ts
import { InputType, Field, PartialType, ID } from '@nestjs/graphql';
import { TodoPriority, TodoStatus } from 'src/enums';

@InputType()
export class CreateTodoInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  dueDate?: Date;

  @Field()
  status?: TodoStatus;

  @Field()
  priority?: TodoPriority;

  @Field(() => [ID], { nullable: true })
  categoryIds: string[];
}
@InputType()
export class UpdateTodoInput extends PartialType(CreateTodoInput) {}
