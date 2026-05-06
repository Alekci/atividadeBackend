import { Injectable } from '@nestjs/common';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';
import { Aluno } from './entities/aluno.entity';

@Injectable()
export class AlunosService {
  private alunos: Aluno[] = [];
  private nextId = 1;

  create(createAlunoDto: CreateAlunoDto) {
    const novoAluno = new Aluno({
      id: this.nextId++,
      ...createAlunoDto,
    });

    this.alunos.push(novoAluno);
    return novoAluno;
  }

  findAll() {
    return this.alunos;
  }

  findOne(id: number) {
    return this.alunos.find((aluno) => aluno.id === id);
  }

  update(id: number, updateAlunoDto: UpdateAlunoDto) {
    const aluno = this.findOne(id);
    if (!aluno) {
      return null;
    }

    Object.assign(aluno, updateAlunoDto);
    return aluno;
  }

  remove(id: number) {
    const index = this.alunos.findIndex((aluno) => aluno.id === id);
    if (index === -1) {
      return null;
    }

    return this.alunos.splice(index, 1)[0];
  }
}
