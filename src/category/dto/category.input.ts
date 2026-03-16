// dto/create-user.input.ts
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class CreateCategoryInput {
  @Field()
  name: string;

  @Field({ nullable: true })
  color?: string;
}
@InputType()
export class UpdateCategoryInput extends PartialType(CreateCategoryInput) {}
