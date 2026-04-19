import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from './user.service';
import { User } from './user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  users: User[] = [];
  currentUser: User = { id: 0, nome: '', email: '' };
  isEditing: boolean = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users = this.userService.getUsers();
  }

  saveUser(): void {
    if (this.isEditing) {
      this.userService.updateUser(this.currentUser);
    } else {
      this.userService.addUser(this.currentUser);
    }
    this.resetForm();
    this.loadUsers();
  }

  editUser(user: User): void {
    this.currentUser = { ...user };
    this.isEditing = true;
  }

  deleteUser(id: number): void {
    if(confirm('Tem certeza que deseja excluir?')) {
      this.userService.deleteUser(id);
      this.loadUsers();
    }
  }

  resetForm(): void {
    this.currentUser = { id: 0, nome: '', email: '' };
    this.isEditing = false;
  }
}