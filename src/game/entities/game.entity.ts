import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class Game extends Model {
  @Column
  title!: string;

  @Column
  genre!: string;
}
