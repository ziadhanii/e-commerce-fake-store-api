import { Component, OnInit, model } from '@angular/core';
import { GalleriaModule } from 'primeng/galleria';
import { CardComponent } from "../../shared/card/card/card.component";
import { IProduct } from '../../core/interface/Product/IProduct';
import { PopularPipe } from '../../core/pipes/popular.pipe';
import { UserService } from '../../core/service/user.service';
import { ProductService } from '../../core/service/product.service';
import { CartService } from '../../core/service/cart.service';
@Component({
  selector: 'app-home',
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

  constructor(private productService: ProductService) { }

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
        next: (response: IProduct[]) => {
          this.smallProducts = response.slice(0, 4);
          this.bestProducts = response.map((product) => {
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
