import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interfaces";

export class CountryMapper{
    
    static restcountryToCountry(restCountry: RESTCountry): Country{
        return {
            cca2: restCountry.cca2,
            flag: restCountry.flags.png,
            flagSvg: restCountry.flags.svg,
            name: restCountry.translations['spa'].common ?? 'No spanish Name',
            capital: restCountry.capital[0],
            population: restCountry.population,
            
        }
    }

    static restcountriesToCountries(restCountries: RESTCountry[]): Country[]{
        return restCountries.map(this.restcountryToCountry);
    }
}