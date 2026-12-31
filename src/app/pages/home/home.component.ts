import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GalleriaModule } from 'primeng/galleria';
import { CardComponent } from "../../shared/card/card/card.component";
import { IProduct } from '../../core/interface/Product/IProduct';
import { PopularPipe } from '../../core/pipes/popular.pipe';
import { ProductService } from '../../core/service/product.service';
@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  standalone: true,
  styleUrl: './home.component.scss',
  imports: [GalleriaModule, CardComponent, PopularPipe],
  providers: []
})
export class HomeComponent {
  images: any[] | undefined;
  smallProducts!: IProduct[];
  bestProducts!: IProduct[];
  private readonly productService = inject(ProductService);

  ngOnInit() {
    this.images = [
      {
        itemImageSrc: './assets/product (1).jpg',
        alt: 'Description for product 1',
        title: 'Title 1'
      },
      {
        itemImageSrc: './assets/product (2).jpg',
        alt: 'Description for product 2',
        title: 'Title 2'
      },
      {
        itemImageSrc: './assets/product (3).jpg',
        alt: 'Description for product 3',
        title: 'Title 3'
      },
      {
        itemImageSrc: './assets/product (4).jpg',
        alt: 'Description for product 4',
        title: 'Title 4'
      },
    ];
    this.getAllProducts();
  }

  getAllProducts() {
    const storedCart = localStorage.getItem('cartState');
    const cartState = storedCart ? JSON.parse(storedCart) : {};
    this.productService.getAllProducts().subscribe(
      {
        next: (response: any) => {
          this.smallProducts = response.products.slice(0, 4);
          this.bestProducts = response.products.map((product: IProduct) => {
            return {
              ...product,
              isAddedToCart: cartState[product._id] ?? false
            };
          });
          console.log(this.bestProducts);
        }
      }
    );
  }



}
