import { NgModule } from "@angular/core";
import { FilterPipe } from "./Pipes/filter.pipe";
import { ShortenPipe } from "./Pipes/shorten.pipe";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { DummyService } from "./services/dummy.service";


@NgModule({
    declarations: [
        ShortenPipe,
        FilterPipe
    ],
    exports: [ShortenPipe, FilterPipe, CommonModule,FormsModule],
    providers:[
        DummyService
    ]
})
export class SharedModule {
  
}