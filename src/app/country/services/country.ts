import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interfaces';
import { CountryMapper } from '../mappers/country.mapper';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { Region } from '../interfaces/regions.type';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string,Country[]>();
  private queryCacheRegion = new Map<string,Country[]>();

  API_URL = 'https://restcountries.com/v3.1';

  searchByCapital(capital: string): Observable<Country[]> {
    capital = capital.toLowerCase();

    if (this.queryCacheCapital.has(capital)) {
      return of(this.queryCacheCapital.get(capital) ?? []);
    }

    return this.http.get<RESTCountry[]>(`${this.API_URL}/capital/${capital}`)
      .pipe(
        map((restCountries) => CountryMapper.restcountriesToCountries(restCountries)),
        tap(countries => this.queryCacheCapital.set(capital,countries)),
        catchError((error) => {

          console.log('Error fetching ' + error);

          return throwError(() => new Error('Error al buscar países por capital'));
        })
      )

  }


  searchByCountry(country: string): Observable<Country[]> {
    country = country.toLowerCase();

    if(this.queryCacheCountry.has(country)){
      return of(this.queryCacheCountry.get(country) ?? []);
    }



    return this.http.get<RESTCountry[]>(`${this.API_URL}/name/${country}`)
      .pipe(
        map((restCountries) => CountryMapper.restcountriesToCountries(restCountries)),
        tap(countries=> this.queryCacheCountry.set(country,countries)),
        catchError((error) => {
          console.log('Error Fetching' + error);

          return throwError(() => new Error('Error al bucar el país'))
        })
      )
  }

  searchCountryByAlphaCode(code: string) {
    

    return this.http.get<RESTCountry[]>(`${this.API_URL}/alpha/${code}`)
      .pipe(
        map((restCountries) => CountryMapper.restcountriesToCountries(restCountries)),
        map(countries => countries.at(0)),
        catchError((error) => {
          console.log('Error Fetching' + error);

          return throwError(() => new Error('No se pudo obtener países con ese código ' + code))
        })
      )
  }
  
  SearchCountryByRegion(region: string): Observable<Country[]>{
    const url = `${this.API_URL}/region/${region}`;
    region = region.toLowerCase();

    if(this.queryCacheRegion.has(region)){
      return of(this.queryCacheRegion.get(region) || []);
    }

    return this.http.get<RESTCountry[]>(url).pipe(
      map(restCountries => CountryMapper.restcountriesToCountries(restCountries)),
      tap(countries => this.queryCacheRegion.set(region,countries)),
      catchError((error)=>{
        console.log('Error fetching '+error);

        return throwError(()=> new Error('No se pudo obtener los países de la región'))
      })

      
    )




  }
}