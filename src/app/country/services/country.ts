import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interfaces';
import { CountryMapper } from '../mappers/country.mapper';
import { map, Observable, catchError, throwError, delay } from 'rxjs';
import { Country } from '../interfaces/country.interface';

@Injectable({
  providedIn: 'root',
})
export class CountryService {

  private http = inject(HttpClient);

  URL = 'https://restcountries.com/v3.1';

  searchByCapital(capital: string): Observable<Country[]> {
    {
      capital = capital.toLowerCase();

      return this.http.get<RESTCountry[]>(`${this.URL}/capital/${capital}`)
        .pipe(
          map((restCountries) => CountryMapper.restcountriesToCountries(restCountries)),
          delay(3000),
          catchError((error) => {
            
            console.log('Error fetching '+ error);

            return throwError(() => new Error('Error al buscar países por capital'));
          })
        )
    }
  }

  searchByCountry(country: string): Observable<Country[]>{
    
    return this.http.get<RESTCountry[]>(`${this.URL}/name/${country}`)
    .pipe(
      map((restCountries) => CountryMapper.restcountriesToCountries(restCountries)),
      delay(2000),
      catchError((error)=>{
        console.log('Error Fetching'+ error);

        return throwError(()=> new Error('Error al bucar el país'))
      })
    )
  }

    searchCountryByAlphaCode(code: string){
    
    return this.http.get<RESTCountry[]>(`${this.URL}/alpha/${code}`)
    .pipe(
      map((restCountries) => CountryMapper.restcountriesToCountries(restCountries)),
      map( countries => countries.at(0)),
      catchError((error)=>{
        console.log('Error Fetching'+ error);

        return throwError(()=> new Error('No se pudo obtener países con ese código '+ code))
      })
    )
  }
}