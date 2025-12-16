import { Component, inject } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-home-component',
  imports: [FormsModule, HttpClientModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  pageTitle:string="AIR University";
  firstName:string="Aroush Tahir";
  currentDate:Date = new Date();
  httpClient = inject(HttpClient);
  public data:Array<any> = [];

  ngOnInit() {
    this.httpClient.get('https://jsonplaceholder.typicode.com/posts').subscribe({
      next:(data:any) => {
        this.data = data;
      }, error:(err)=>console.log(err)
    })
  }
}
