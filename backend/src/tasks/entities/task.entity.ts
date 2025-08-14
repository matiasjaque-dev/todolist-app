import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  AutoIncrement,
  CreatedAt,
  UpdatedAt,
  Table,
} from 'sequelize-typescript';

export interface TaskAttributes {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  dueDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TaskCreationAttributes extends Omit<TaskAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

@Table({
  tableName: 'tasks',
  timestamps: true,
})
export class Task extends Model<TaskAttributes, TaskCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  description: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  completed: boolean;

  @Column({
    type: DataType.ARRAY(DataType.STRING),
    defaultValue: [],
  })
  tags: string[];

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  dueDate: Date;

  @CreatedAt
  @Column({
    type: DataType.DATE,
  })
  createdAt: Date;

  @UpdatedAt
  @Column({
    type: DataType.DATE,
  })
  updatedAt: Date;
}