import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
providedIn:'root'
})

export class FoodService{

api="http://localhost/mycanteen-api/";

constructor(private http:HttpClient){}

addFood(data:any){

return this.http.post(
this.api+"addFood.php",
data
);

}

}