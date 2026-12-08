import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: false,
  name: 'iso'
})
export class IsoCurrencyPipe implements PipeTransform {

  transform(
    value: number, 
    args: Arguments = {decimal:',', thousands:'.'}
  ): string {
    if (!args.decimal || args.decimal.trim() == '') {
      args.decimal = ','
    }
    if (!args.thousands || args.thousands.trim() == '') {
      args.thousands = '.'
    }
    if (value && args.decimal != args.thousands) {
      let string = value.toString();
      let sections: string[] = string.split('.');
      let mainPart: string[] = this.splitStringFromEnd(sections[0], 3)
      sections[0] = mainPart.join(args.thousands);
      return sections.join(args.decimal)
    } else {
      return '';
    }
  }
  
  private splitStringFromEnd(customString, every): string[] {
    var result = [], counter = every;
    for (var i = counter; counter <= customString.length; counter += every) {
      result.unshift(customString.substr(customString.length - counter, every))
    }
    var diff = counter - customString.length;
    var remainder = every - diff;
    if(remainder > 0) { result.unshift(customString.substr(0, remainder)) }
    return result;
  }

}

interface Arguments{
  decimal?: string, thousands?: string
}
