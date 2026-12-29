import type { User } from "../models/user.js";

const users: User[] = [];

export function addUser(user: User): void {
    users.push(user);
}

export function getUsers(): User[] {
    return users;
}