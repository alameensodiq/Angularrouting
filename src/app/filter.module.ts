import { NgModule } from "@angular/core";
import { FilterPipesComponent } from "./filter-pipes/filter-pipes.component";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { SharedModule } from "./shared.module";



@NgModule({
    declarations: [
        FilterPipesComponent,

    ],
    imports: [
        SharedModule,
        RouterModule.forChild([
            {path: 'filterpipes', component: FilterPipesComponent},

        ])
    ]
})

export class FilterModule {

}