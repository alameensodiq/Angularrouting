import { HttpClient, HttpEventType, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Post } from "../posts/Post.model";
import { map, switchMap, take, tap } from "rxjs";
import { AuthService } from "./auth.service";
@Injectable ({providedIn: 'root'})


export class PostService {

    constructor(private http: HttpClient,private authService: AuthService) {

    }

    fetchPosts() {
        return this.http
        .get<{ [key: string]: Post }>('https://ng-complete-guide-aad09.firebaseio.com/posts.json', 
            // {
            //     // headers: new HttpHeaders({
            //     //     'custom-header': 'leela'
            //     // }),
            //     params: searchParams
            //     // params: new HttpParams().set('custom', 'hai')
            // }
        ).pipe(map((response: {[key: string]: Post}) => {
            const posts: Post[] = [];
            for (const key in response) {
                // if (response.hasOwnProperty(key)) {
                posts.push({...response[key], key});
                // }
            }
          return posts;
          }))

        // return this.authService.userSub.pipe(
        //     take(1),
        //     switchMap(user => {
        //         let searchParams = new HttpParams();
        //         if(!user){
        //             throw new Error('User is null')
        //         }
        //         if(user && user.token){
        //             searchParams.append('auth', user.token);
        //         }
        //    }),
        // )

        // .pipe(
        //     map((response: {[key: string]: Post}) => {
        //     const posts: Post[] = [];
        //     for (const key in response) {
        //         // if (response.hasOwnProperty(key)) {
        //         posts.push({...response[key], key});
        //         // }
        //     }
        //   return posts;
        //   })
        // );
     


    }

    createPost (postData: Post) {

        return this.http.post<{name: string}>('https://ng-complete-guide-aad09.firebaseio.com/posts.json', postData, {
            headers: new HttpHeaders({
                'custom-header': 'post leela'
            }),

            // observe: 'response'
            observe: 'body'
        })
   

    }

    clearPosts() {
        return this.http.delete('https://ng-complete-guide-aad09.firebaseio.com/posts.json', {
            observe: 'events',
            responseType: 'text'
        }).pipe(tap(response => {
            // console.log(response)
            // if(response.type === 0){
            //     console.log('request sent')
            // }
            if(response.type === HttpEventType.Sent){
                console.log('request sent')
            }
            if(response.type === HttpEventType.Response){
                console.log(response.body)
            }
        }))
        .subscribe(response => {
            console.log(response)

        })
   
    }

}