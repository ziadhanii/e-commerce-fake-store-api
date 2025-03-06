import { Pipe, type PipeTransform } from '@angular/core';
import { IProduct } from '../interface/Product/IProduct';

@Pipe({
  name: 'popular',
})
export class PopularPipe implements PipeTransform {

  transform(products: IProduct[]): IProduct[] {
    return products.filter((product) => product?.popular === true);
  }
}
