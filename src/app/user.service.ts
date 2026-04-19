// src/app/user.service.ts
import { Injectable } from '@angular/core';
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Nosso "banco de dados" inicial
  private users: User[] = [
    { id: 1, nome: 'João Silva', email: 'joao@email.com' },
    { id: 2, nome: 'Maria Souza', email: 'maria@email.com' }
  ];

  constructor() { }

  // READ (Ler todos)
  getUsers(): User[] {
    return this.users;
  }

  // CREATE (Criar)
  addUser(user: User): void {
    // Gera um ID fictício baseado no tamanho do array
    user.id = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
    this.users.push(user);
  }

  // UPDATE (Atualizar)
  updateUser(updatedUser: User): void {
    const index = this.users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      this.users[index] = updatedUser;
    }
  }

  // DELETE (Deletar)
  deleteUser(id: number): void {
    this.users = this.users.filter(u => u.id !== id);
  }
}