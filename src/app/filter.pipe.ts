import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], searchText: string): any[] {
    if (!items) return [];
    if (!searchText) return items;

    searchText = searchText.toLowerCase();

    return items.filter(item => {
      return (
        item.nom?.toLowerCase().includes(searchText) ||
        item.prenom?.toLowerCase().includes(searchText) ||
        item.telephone?.toLowerCase().includes(searchText) ||
        item.adresse?.toLowerCase().includes(searchText)
      );
    });
  }
}
