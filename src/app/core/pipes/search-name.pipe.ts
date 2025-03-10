import { Pipe, PipeTransform } from '@angular/core';
import { IProduct } from '../interface/Product/IProduct';

@Pipe({
  name: 'searchName'
})
export class SearchNamePipe implements PipeTransform {

  transform(products: IProduct[], searchTerm: string): IProduct[] {
    if (searchTerm) {
      return products.filter((product) => product?.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return products;
  }

}
