import { Component, inject, linkedSignal, resource, signal, Signal } from '@angular/core';
import { SearchInput } from "../../component/search-input/search-input";
import { CountryList } from "../../component/country-list/country-list";
import { Country } from '../../interfaces/country.interface';
import { firstValueFrom, of } from 'rxjs';
import { CountryService } from '../../services/country';
import { rxResource } from '@angular/core/rxjs-interop';
import { NotFound } from "../../shared/components/not-found/not-found";
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-country-page',
  imports: [SearchInput, CountryList, NotFound],
  templateUrl: './by-country-page.html',

})
export class ByCountryPage {

  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  route = inject(Router);

  queryParam =  this.activatedRoute.snapshot.queryParamMap.get("query")?? "";
  query = linkedSignal(()=>this.queryParam);


    countryResource = rxResource({
    params: () => ({ query: this.query()}),
    stream: ({params}) => {
      if(!params.query) return of([]);

      this.route.navigate(['/country/by-country'], {
        queryParams:{
          query: params.query
        }
      })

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

