import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-hello-list',
  templateUrl: './hello-list.component.html',
})
export class HelloListComponent implements OnInit {
  dataList: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.http.get<any[]>('http://localhost:8080/example').subscribe({
      next: (data) => this.dataList = data,
      error: (err) => console.error('Error:', err)
    });
  }
}
