import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CarrierService } from '../../_services/carrier.service';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import * as XLSX from 'xlsx';

interface Carrier {
  LOCATIONS_INPUT?: string;
  CRANE__INPUT?: string;
  CONTAINER?: string;
  FULL_LOADS?: string;
  General_freight?: string;
  CARRIER: string;
  PHONE?: string;
  CONTACT?: string;
  NOTES?: string;
}

@Component({
  selector: 'app-carrier-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule
  ],
  templateUrl: './CarrierList.html',
  styleUrls: ['./CarrierList.scss']
})
export class CarrierListComponent implements OnInit {
  carriers: Carrier[] = [];
  filteredData: Carrier[] = [];
  displayedColumns: string[] = ['CARRIER', 'PHONE', 'CONTACT', 'LOCATIONS_INPUT', 'NOTES'];

  loading = false;
  error = '';

  showAdvanced = false;

  // Pagination
  pageSize = 10;
  pageIndex = 0;
  pagedData: Carrier[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // Advanced filter values
  filterValues: Partial<Record<keyof Carrier, string>> = {};

  constructor(private carrierService: CarrierService) {}

  ngOnInit(): void {
    this.fetchCarriers();
  }

  fetchCarriers() {
    this.loading = true;
    this.carrierService.getAllCarriers().subscribe({
      next: (data) => {
        this.carriers = data;
        this.filteredData = [...this.carriers];
        this.updatePagedData();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load carriers';
        this.loading = false;
        console.error(err);
      }
    });
  }

  // Basic filter
  applyFilter(value: string) {
    const filter = value.trim().toLowerCase();
    this.filteredData = this.carriers.filter(c =>
      Object.values(c).some(v => v?.toString().toLowerCase().includes(filter))
    );
    this.pageIndex = 0;
    this.updatePagedData();
  }

  // Advanced filter helpers
  getFilterValue(column: string): string {
    return this.filterValues[column as keyof Carrier] ?? '';
  }

  setFilterValue(column: string, value: string) {
    this.filterValues[column as keyof Carrier] = value;
    this.applyAdvancedFilter();
  }

  applyAdvancedFilter() {
    const keys = Object.keys(this.filterValues) as (keyof Carrier)[];
    this.filteredData = this.carriers.filter(c =>
      keys.every(key => {
        const val = this.filterValues[key];
        if (!val) return true;
        const cellValue = c[key];
        return cellValue?.toString().toLowerCase().includes(val.toLowerCase());
      })
    );
    this.pageIndex = 0;
    this.updatePagedData();
  }

  // Pagination
  updatePagedData() {
    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;
    this.pagedData = this.filteredData.slice(start, end);
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
    this.updatePagedData();
  }

  // Export to Excel
  exportToExcel() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredData);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Carriers');
    XLSX.writeFile(wb, 'Carriers.xlsx');
  }
}

// import { Component, OnInit, ViewChild } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { HttpClientModule } from '@angular/common/http';
// import { CarrierService } from '../../_services/carrier.service';
// import { MatTableModule } from '@angular/material/table';
// import { MatSortModule } from '@angular/material/sort';
// import { MatPaginatorModule } from '@angular/material/paginator';
// import { MatInputModule } from '@angular/material/input';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatSort, MatSortHeader, Sort } from '@angular/material/sort';
// import { MatPaginator, PageEvent } from '@angular/material/paginator';
// import { FormsModule } from '@angular/forms';
// import { BehaviorSubject } from 'rxjs';
// import * as XLSX from 'xlsx';
// import { MatButtonModule } from '@angular/material/button';
// import { MatDialogModule, MatDialog } from '@angular/material/dialog';
// import { MatIconModule } from '@angular/material/icon';

// interface Carrier {
//     LOCATIONS_INPUT?: string;
//     CRANE__INPUT?: string;
//     CONTAINER?: string;
//     FULL_LOADS?: string;
//     General_freight?: string;
//     CARRIER: string;
//     PHONE?: string;
//     CONTACT?: string;
//     NOTES?: string;
// }

// @Component({
//     selector: 'app-carrier-list',
//     standalone: true,
//     imports: [
//         CommonModule,
//         FormsModule,
//         HttpClientModule,
//         MatTableModule,
//         MatSortModule,
//         MatPaginatorModule,
//         MatInputModule,
//         MatFormFieldModule,
//         MatButtonModule,
//         MatIconModule,
//         MatDialogModule,
//     ],
//     templateUrl: './CarrierList.html',
//     styleUrls: ['./CarrierList.scss']
// })
// export class CarrierListComponent implements OnInit {

//     carriers: Carrier[] = [];
//     filteredData: Carrier[] = [];
//     displayedColumns: string[] = ['CARRIER', 'PHONE', 'CONTACT', 'LOCATIONS_INPUT', 'NOTES'];
//     loading = false;
//     error = '';

     

//     // Pagination
//     pageSize = 10;
//     pageIndex = 0;
//     pagedData: Carrier[] = [];

//     @ViewChild(MatPaginator) paginator!: MatPaginator;
//     @ViewChild(MatSort) sort!: MatSort;

//     showAdvanced: any;

//     constructor(private carrierService: CarrierService, private dialog: MatDialog) { }

//     ngOnInit(): void {
//         this.fetchCarriers();
//     }

    
//     fetchCarriers() {
//         this.loading = true;
//         this.carrierService.getAllCarriers().subscribe({
//             next: (data) => {
//                 this.carriers = data;
//                 this.filteredData = [...this.carriers];
//                 this.updatePagedData();
//                 this.loading = false;
//             },
//             error: (err) => {
//                 this.error = 'Failed to load carriers';
//                 this.loading = false;
//                 console.error(err);
//             }
//         });
//     }

//     // Basic filter
//     applyFilter(value: string) {
//         const filter = value.trim().toLowerCase();
//         this.filteredData = this.carriers.filter(c =>
//             Object.values(c).some(v => v?.toString().toLowerCase().includes(filter))
//         );
//         this.pageIndex = 0;
//         this.updatePagedData();
//     }


   
//     // Advanced filter
//     applyAdvancedFilter() {
//         const keys = Object.keys(this.filterValues) as (keyof Carrier)[];
//         this.filteredData = this.carriers.filter(c =>
//             keys.every(key => {
//                 const val = this.filterValues[key];
//                 if (!val) return true;
//                 const cellValue = c[key];
//                 return cellValue?.toString().toLowerCase().includes(val.toLowerCase());
//             })
//         );
//         this.pageIndex = 0;
//         this.updatePagedData();
//     }



//     // Pagination
//     updatePagedData() {
//         const start = this.pageIndex * this.pageSize;
//         const end = start + this.pageSize;
//         this.pagedData = this.filteredData.slice(start, end);
//     }

//     onPageChange(event: PageEvent) {
//         this.pageSize = event.pageSize;
//         this.pageIndex = event.pageIndex;
//         this.updatePagedData();
//     }

//     // Export to Excel
//     exportToExcel() {
//         const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredData);
//         const wb: XLSX.WorkBook = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(wb, ws, 'Carriers');
//         XLSX.writeFile(wb, 'Carriers.xlsx');
//     }


//    filterValues: Partial<Record<keyof Carrier, string>> = {};

// getFilterValue(key: keyof Carrier): string {
//   return this.filterValues[key] ?? '';
// }

// setFilterValue(key: keyof Carrier, value: string) {
//   this.filterValues[key] = value;
//   this.applyAdvancedFilter();
// }

// // Helper to safely cast string column to keyof Carrier
// getFilterValueForColumn(col: string): string {
//   return this.getFilterValue(col as keyof Carrier);
// }

// setFilterValueForColumn(col: string, value: string) {
//   this.setFilterValue(col as keyof Carrier, value);
// }

// }