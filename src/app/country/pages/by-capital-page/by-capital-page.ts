import { Component, inject, resource, signal } from '@angular/core';
import { SearchInput } from '../../component/search-input/search-input';
import { CountryList } from "../../component/country-list/country-list";
import { CountryService } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {

  countryService = inject(CountryService);

  query = signal('');


  countryResource = rxResource({
    params: () => ({ query: this.query()}),
    stream: ({params}) => {
      if(!params.query) return of([]);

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
