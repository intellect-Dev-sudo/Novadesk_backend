import { Column, DataType, Model, Table } from 'sequelize-typescript';

// Define attributes

export type UserRole = 'admin' | 'manager' | 'employee';

export interface UserAttributes {
    id: number;
    email: string;
    password: string;
    name: string;
    role: 'Admin' | 'Manager' | 'Employee';
}

// Attributes required when creating a new record (id auto-generated)
export type UserCreationAttributes = Omit<UserAttributes, 'id'>;

@Table({ tableName: 'users' })
export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    declare id: number; // ✅ "declare" avoids TypeScript overwrite warning

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    declare email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    declare password: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    declare name: string;
    @Column({
        type: DataType.ENUM('admin', 'manager', 'employee'), // ✅ enum values
        allowNull: false,
        defaultValue: 'employee', // default role
    })
    declare role: 'Admin' | 'Manager' | 'Employee';
}
