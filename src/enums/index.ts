import { registerEnumType } from '@nestjs/graphql';

export enum TodoStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}
registerEnumType(TodoStatus, {
  name: 'TodoStatus',
});

export enum TodoPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}
registerEnumType(TodoPriority, {
  name: 'TodoPriority',
});
