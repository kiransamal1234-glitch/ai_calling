import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
// bcrypt not needed for dev
// import * as bcrypt from 'bcrypt';
import { User } from '../../entities/user.entity';
import { Organization } from '../../entities/organization.entity';
import { getDefaultOrganizationId } from '../../common/demo-tenant';
import { CreateUserDto, UpdateUserDto } from './dtos/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Organization)
    private organizationsRepository: Repository<Organization>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    // TODO: Use bcrypt for password hashing in production
    const hashedPassword = createUserDto.password; // placeholder
    const organizationId =
      createUserDto.organizationId || (await getDefaultOrganizationId(this.organizationsRepository));
    const user = this.usersRepository.create({
      ...createUserDto,
      organizationId,
      password: hashedPassword,
    });
    return this.usersRepository.save(user);
  }

  async findAll(organizationId: string): Promise<User[]> {
    return this.usersRepository.find({
      where: { organizationId },
      select: [
        'id',
        'email',
        'firstName',
        'lastName',
        'role',
        'isActive',
        'createdAt',
        'updatedAt',
      ],
    });
  }

  async findById(id: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { id },
      select: [
        'id',
        'email',
        'firstName',
        'lastName',
        'role',
        'isActive',
        'createdAt',
        'updatedAt',
      ],
    });
  }

  async findByEmail(email: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(id, updateUserDto);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.usersRepository.softDelete(id);
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    // TODO: Use bcrypt for password comparison in production
    return password === user.password; // placeholder
  }
}
