import { IProduct } from '../../core/interface/Product/IProduct';
import { ProductService } from './../../core/service/product.service';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CardComponent } from "../../shared/card/card/card.component";
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { SearchNamePipe } from '../../core/pipes/search-name.pipe';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  selector: 'app-products',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CardComponent, FormsModule, SearchNamePipe, InputIconModule, IconFieldModule, InputTextModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  allProducts: IProduct[] = [];
  searchTerm: string = '';
  private readonly productService = inject(ProductService);

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        this.allProducts = response.products;
      },
      error: (error) => {
        console.log(error);
      }
    });

  }


}
