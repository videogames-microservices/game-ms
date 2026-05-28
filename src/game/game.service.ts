import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize/dist/common/sequelize.decorators';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { Game } from './entities/game.entity';

@Injectable()
export class GameService {
  constructor(
    @InjectModel(Game)
    private gameModel: typeof Game,
  ) {}

  create(createGameDto: CreateGameDto) {
    return this.gameModel.create(createGameDto as any);
  }

  findAll() {
    return this.gameModel.findAll();
  }

  findOne(id: number) {
    return this.gameModel.findByPk(id);
  }

  update(id: number, updateGameDto: UpdateGameDto) {
    return this.gameModel.update(updateGameDto as any, { where: { id } });
  }

  remove(id: number) {
    return this.gameModel.destroy({ where: { id } });
  }
}
