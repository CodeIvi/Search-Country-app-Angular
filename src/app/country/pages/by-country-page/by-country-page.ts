import { Component, inject, resource, signal, Signal } from '@angular/core';
import { SearchInput } from "../../component/search-input/search-input";
import { CountryList } from "../../component/country-list/country-list";
import { Country } from '../../interfaces/country.interface';
import { firstValueFrom, of } from 'rxjs';
import { CountryService } from '../../services/country';
import { rxResource } from '@angular/core/rxjs-interop';
import { NotFound } from "../../shared/components/not-found/not-found";

@Component({
  selector: 'app-by-country-page',
  imports: [SearchInput, CountryList, NotFound],
  templateUrl: './by-country-page.html',

})
export class ByCountryPage {

  countryService = inject(CountryService);

  query = signal('');


    countryResource = rxResource({
    params: () => ({ query: this.query()}),
    stream: ({params}) => {
      if(!params.query) return of([]);

      return this.countryService.searchByCountry(params.query)
},
})
  

}



  // countryResource = resource({
  //   params: () => ({query: this.query()}),
  //   loader: async({params}) =>{
  //     if(!params.query) return [];

  //     return await firstValueFrom(
  //       this.countryService.searchByCountry(params.query)
  //     )
  //   }
  // })

