import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Data } from '@angular/router';
import { Observable, Subscription, filter, interval, map } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  intervalSubscription: Subscription = new Subscription;
  routeSubscription: Subscription = new Subscription;

  constructor(private route: ActivatedRoute) {

  }

  ngOnInit(): void {
    this.routeSubscription = this.route.data.subscribe((data: Data) => {
      console.log(data)

    }, error => {
      console.log(error)
    })

    // this.intervalSubscription = interval(1000).subscribe(count => {
    //   console.log(count)
    // })

    let customObservable = Observable.create((observer: {
      complete: any;
      error: any; next: (arg0: number) => void; }) => {
      let count = 0;
      setInterval(() => {
        observer.next(count);
        if(count > 3){
          observer.error('count is greater than 3')
        }
        if(count > 2){
          observer.complete()
        }
        count++;
             
      }, 1000)
    })

    this.intervalSubscription = customObservable.pipe(
      filter((data: number) => data > 0)
      ,map((data: number) => {
      // data = data + 1;
      return 'count is' + data
    })).subscribe((data: any) => {
      console.log(data)
    }, (error: any) => {
      console.log(error)
    }), () => {
      console.log('complete')
    }
    
  }

  ngOnDestroy(): void {
    this.intervalSubscription.unsubscribe();
    this.routeSubscription.unsubscribe();
    
  }

}
function data(value: unknown, index: number): value is unknown {
  throw new Error('Function not implemented.');
}

