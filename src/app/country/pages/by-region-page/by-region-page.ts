import { Component } from '@angular/core';
import { SearchInput } from "../../component/search-input/search-input";
import { CountryList } from "../../component/country-list/country-list";

@Component({
  selector: 'app-by-region-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPage {}
