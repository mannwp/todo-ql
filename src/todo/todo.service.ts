import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoInput, UpdateTodoInput } from './dto/todo.input';
import { In, Repository } from 'typeorm';
import { Todo } from './entities/todo.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from 'src/category/category.entity';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private todoRepo: Repository<Todo>,
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
  ) {}
  async create(createTodoInput: CreateTodoInput): Promise<Todo> {
    const { categoryIds, ...rest } = createTodoInput;
    const todo = this.todoRepo.create(rest);

    if (categoryIds?.length) {
      todo.categories = await this.categoryRepo.findBy({
        id: In(categoryIds),
      });
    } else {
      todo.categories = []; // always initialise the array
    }

    return this.todoRepo.save(todo);
  }

  findAll(): Promise<Todo[]> {
    return this.todoRepo.find({ relations: ['categories'] });
  }

  async findOne(id: string) {
    const todo = await this.todoRepo.findOne({
      where: { id },
      relations: ['categories'],
    });
    if (!todo) {
      throw new NotFoundException(`Todo with ${id} not found`);
    }
    return todo;
  }

  async update(id: string, updateTodoInput: UpdateTodoInput) {
    const todo = await this.findOne(id);
    const { categoryIds, ...fields } = updateTodoInput;
    Object.assign(todo, fields);
    if (categoryIds !== undefined) {
      todo.categories = categoryIds.length
        ? await this.categoryRepo.findBy({
            id: In(categoryIds),
          })
        : [];
    }

    return await this.todoRepo.save(todo);
  }

  async remove(id: string): Promise<boolean> {
    const todo = await this.findOne(id);
    await this.todoRepo.remove(todo);
    return true;
  }
}
