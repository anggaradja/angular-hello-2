/* import { Component } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-hello',
  templateUrl: './hello.component.html',
  styleUrls: ['./hello.component.css']
})
export class HelloComponent {
  name: string = '';
  description: string = '';
  responseMessage: string = '';
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  sendHello() {
    this.clearMessages();

    if (!this.name || !this.description) {
      this.errorMessage = 'Name dan Description wajib diisi!';
      return;
    }

    const params = new HttpParams()
      .set('name', this.name)
      .set('description', this.description);

    this.http.get('/example/hello', { params, responseType: 'text' })
      .subscribe({
        next: (response) => this.responseMessage = response,
        error: (error) => this.handleError(error)
      });
  }

  // ✅ POST method
  createHello() {
    this.clearMessages();

    if (!this.name || !this.description) {
      this.errorMessage = 'Name dan Description wajib diisi!';
      return;
    }

    this.http.post('/example', {
      name: this.name,
      description: this.description
    }, { responseType: 'text' }).subscribe({
      next: (response) => this.responseMessage = response,
      error: (error) => this.handleError(error)
    });
  }

  // ✅ PUT method
  updateHello() {
    this.clearMessages();

    if (!this.name || !this.description) {
      this.errorMessage = 'Name dan Description wajib diisi!';
      return;
    }

    this.http.put(`/example/${this.name}`, {
      name: this.name,
      description: this.description
    }, { responseType: 'text' }).subscribe({
      next: (response) => this.responseMessage = response,
      error: (error) => this.handleError(error)
    });
  }

  // ✅ DELETE method
  deleteHello() {
    this.clearMessages();

    if (!this.name) {
      this.errorMessage = 'Name wajib diisi untuk menghapus.';
      return;
    }

    this.http.delete(`/example/${this.name}`, {
      responseType: 'text'
    }).subscribe({
      next: (response) => this.responseMessage = response,
      error: (error) => this.handleError(error)
    });
  }

  // 🔧 Helper functions
  clearMessages() {
    this.responseMessage = '';
    this.errorMessage = '';
  }

  handleError(error: any) {
    if (typeof error.error === 'string') {
      this.errorMessage = error.error;
    } else if (error.message) {
      this.errorMessage = error.message;
    } else {
      this.errorMessage = 'Terjadi kesalahan. Silakan coba lagi.';
    }
  }
}
 */

import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-hello',
  templateUrl: './hello.component.html',
  styleUrls: ['./hello.component.css']
})
export class HelloComponent {
  name: string = '';
  description: string = '';
  responseMessage: string = '';
  errorMessage: string = '';
  dataList: any[] = [];
  editIndex: number | null = null;

  constructor(private http: HttpClient) {}

  createHello() {
    if (!this.name || !this.description) {
      this.errorMessage = 'Name dan Description wajib diisi!';
      return;
    }

    const body = { name: this.name, description: this.description };
    this.http.post('/example/hello', body, { responseType: 'text' })
      .subscribe({
        next: (response) => {
          this.responseMessage = response;
          this.dataList.push(body);
          this.clearForm();
        },
        error: (error) => this.handleError(error)
      });
  }
  updateHello() {
    if (this.editIndex === null) {
      this.errorMessage = 'Pilih data yang ingin diupdate.';
      return;
    }

    const body = { name: this.name, description: this.description };
    this.http.put('/example/hello', body, { responseType: 'text' })
      .subscribe({
        next: (response) => {
          this.responseMessage = response;
          this.dataList[this.editIndex!] = body;
          this.clearForm();
        },
        error: (error) => this.handleError(error)
      });
  }

  deleteHello() {
    if (!this.name) {
      this.errorMessage = 'Masukkan nama yang ingin dihapus.';
      return;
    }

    this.http.delete(`/example/hello?name=${this.name}`, { responseType: 'text' })
      .subscribe({
        next: (response) => {
          this.responseMessage = response;
          this.dataList = this.dataList.filter(item => item.name !== this.name);
          this.clearForm();
        },
        error: (error) => this.handleError(error)
      });
  }

  editData(index: number) {
    const item = this.dataList[index];
    this.name = item.name;
    this.description = item.description;
    this.editIndex = index;
  }

  deleteData(index: number) {
    const item = this.dataList[index];
    this.http.delete(`/example/hello?name=${item.name}`, { responseType: 'text' })
      .subscribe({
        next: (response) => {
          this.responseMessage = response;
          this.dataList.splice(index, 1);
        },
        error: (error) => this.handleError(error)
      });
  }

  handleError(error: any) {
    if (typeof error.error === 'string') {
      this.errorMessage = error.error;
    } else if (error.message) {
      this.errorMessage = error.message;
    } else {
      this.errorMessage = 'Terjadi kesalahan. Silakan coba lagi.';
    }
  }

  clearForm() {
    this.name = '';
    this.description = '';
    this.editIndex = null;
  }
  getHello() {
  this.http.get<any[]>('/example/hello-all')
    .subscribe({
      next: (response) => {
        this.dataList = response;
      },
      error: (error) => this.handleError(error)
    });
}
}

