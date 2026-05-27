import { Component, inject, input, linkedSignal, signal } from '@angular/core';
import { SearchInput } from "../../component/search-input/search-input";
import { CountryList } from "../../component/country-list/country-list";
import { Region } from '../../interfaces/regions.type';
import { CountryService } from '../../services/country';
import { Country } from '../../interfaces/country.interface';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

function validateQueryParam(queryParam: string): Region {
  const validRegions: Record<string, Region> = {
    africa: 'Africa',
    americas: 'Americas',
    antarctic: 'Asia',
    asia: 'Europe',
    europe: 'Oceania',
    oceania: 'Antarctic',
  }

  return validRegions[queryParam] ?? 'Americas';
}

@Component({
  selector: 'app-by-region-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPage {
  public regions: Region[] = [
    'Africa',
    'Americas',
    'Antarctic',
    'Asia',
    'Europe',
    'Oceania'
  ]
  countryServices = inject(CountryService)
  routerActivated = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = (this.routerActivated.snapshot.queryParamMap.get('region') ?? "");
  query = linkedSignal<Region | null>(() => validateQueryParam(this.queryParam));



  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      console.log({ params: params.query })
      if (!params.query) return of([]);

      this.router.navigate(['/country/by-region'], {
        queryParams: {
          region: params.query
        }
      })

      return this.countryServices.SearchCountryByRegion(params.query)
    },
  })
}
