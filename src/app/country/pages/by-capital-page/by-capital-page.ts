import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInput } from '../../component/search-input/search-input';
import { CountryList } from "../../component/country-list/country-list";
import { CountryService } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {

  countryService = inject(CountryService);
 

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get("query") ?? "";
  query = linkedSignal(()=>this.queryParam);

  countryResource = rxResource({
    params: () => ({ query: this.query()}),
    stream: ({params}) => {
      console.log({query: params.query})
      if(!params.query) return of([]);

      this.router.navigate(['/country/by-capital/'],{
        queryParams:{
          query: params.query
        }
      })

      return this.countryService.searchByCapital(params.query)
},
})
  

}




//SIGNAL DOPADO!
//   countryResource = resource({
//     params: () => ({query: this.query()}),
//     loader: async({params}) =>{
//       if(!params.query) return [];

//       return await firstValueFrom(
//         this.countryService.searchByCapital(params.query)
//       )
//     }
//   })

// }


// isLoading = signal(false);
// isError = signal<string | null>(null);
// countries = signal<Country[]>([]);

// onSearch(capital: string) {
//   if (this.isLoading()) return;

//   this.isLoading.set(true);
//   this.isError.set(null);

//   this.countryService.searchByCapital(capital)
//     .subscribe({
//       next: (countries) => {
//         this.isLoading.set(false);
//         this.countries.set(countries);
//       },
//       error: () => {
//       this.isLoading.set(false);
//       this.countries.set([]);
//       this.isError.set('No se encontraron resultados para la capital: ' + capital);
//       }
//     })
// }

// }
