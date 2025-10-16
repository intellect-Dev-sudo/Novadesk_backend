import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { User } from "./user.model";

@Injectable()
export class UserService {
    constructor(@InjectModel(User) private userModel: typeof User) { }
    async createUser(email: string, password: string, name: string, role: any): Promise<User> {
        const user = await this.userModel.create({ email, password, name, role });
        return user;
    }
    async getAllUser() {
        return this.userModel.findAll();
    }
    async getUserByEmail(email: string) {
        return this.userModel.findOne({ where: { email } });
    }
    async getUserById(id: number) {
        return this.userModel.findByPk(id);
    }
}