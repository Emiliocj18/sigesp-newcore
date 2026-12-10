import { Inject, Injectable, Optional } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { AbstractControl, UntypedFormGroup } from '@angular/forms';
import Swal from 'sweetalert2';
import { MUsuario } from './core/models/SSS/user.model';
import { MUsuarioSistema } from './core/models/SSS/sistema';
import { IUsuarioSistema } from './core/interfaces/Sistema';
import { SIGESP_CRYPTO_CONFIG, SigespCryptoConfig } from './core/tokens/sigesp-crypto.config';
import { decryptAes, encryptAes } from './core/crypto/aes-cipher';

  @Injectable({
    providedIn: 'root'
  })
  export class SigespService {


    private _usuarioActivo: MUsuario | null = null;
    private _url = '';

    /**
     * Usuario asociado al servicio.
     * @deprecated El SSO es la fuente de la sesión; usa `@sigespv5/sso`.
     */
    public get usuarioActivo(): MUsuario | null {
      return this._usuarioActivo;
    }

    public set usuarioActivo(value: MUsuario | null) {
      this._usuarioActivo = value;
    }

    /**
     * URL base de las peticiones.
     * @deprecated Usa `environment.apiUrl`; el interceptor resuelve host y token.
     */
    public get URL(): string {
      return this._url;
    }

    public set URL(value: string) {
      this._url = normalizeUrl(value);
    }



  constructor(
    private http: HttpClient,
    @Optional() @Inject(SIGESP_CRYPTO_CONFIG) private cryptoConfig: SigespCryptoConfig | null
  ) { }


    /**
     * @description Valida que selo se escriban guiones y 9
     * @param event
     */
    public onlyGuionesAndNine(event: any) {
      if (event.key === '-' || event.key === '9') {
        return true;
      }
      return false;
    }



    public dateToString(date: Date): string{
      return `${date.getFullYear()}-${
        date.getMonth() + 1 >= 10 ? date.getMonth() + 1 : `0${date.getMonth() + 1}`
      }-${
        date.getDate() >= 10 ? date.getDate() : `0${date.getDate()}`
      }`
    }


    /**
     * @description Convierte el contenido de un AbstractControl en mayúscula (Usar en evento keyup)
     * @param formGroup Formulario dónde se va a buscar el AbstractControl
     * @param name Nombre del AbstractControl
     * @return void
     * @author Miguel Ramírez
     */
    public changeToUpperCase(formGroup: UntypedFormGroup, name: string): void {
      this.getAbstractControl(formGroup, name).setValue(this.getAbstractControl(formGroup, name).value.toUpperCase());
    }


    /**
     * @description Obtiene el AbstractControl de un formulario
     * @param formGroup Formulario donde se va a buscar el AbstractControl
     * @param name Nombre del AbstractControl
     * @return AbstractControl
     * @author Miguel Ramírez
     */
    public getAbstractControl(formGroup: UntypedFormGroup, name: string): AbstractControl {
      return formGroup.get(name);
    }


    /**
     * @description Previene que se escriban letras en el input (Usar en keypress)
     * @param event Evento del teclado
     * @return boolean
     * @author Miguel Ramírez
     * @modificado como onlyNumero para corregir codigo, usar currency-input si quiere usar decimales 
     */
    public onlyDecimal(event?: any): boolean {
        if (!isNaN(+event.key) && event.keyCode != 32) {
          return true;
        }
        return false;      
    }


    /**
     * @description Previene que se escriban letras en el input (Usar en keypress)
     * @param event Evento del teclado
     * @return boolean
     * @author Miguel Ramírez
     */
    public onlyNumbers(event?: any): boolean {
      // console.log(event);
      if (!isNaN(+event.key) && event.keyCode != 32) {
        return true;
      }
      return false;
    }


     /**
     * @description Acepta solo numero, delete y backspace
     * @param event Evento del teclado
     * @return boolean
     * @author Dimaly Crespo
     */
    public onlyNumbers2(event?: any): boolean {
      if (!isNaN(+event.key)  || event.keyCode == 8 || event.keyCode == 46) {
        return true;
      }
      return false;
    }


     /**
     * @description Acepta solo numero,guiones, parentesis,espacios
     * @param event Evento del teclado
     * @return boolean
     * @author Dimaly Crespo
     */
     public typeNumbersHyphen(event?: any): boolean {
      if (!isNaN(+event.key) || event.keyCode == 8 ||  event.keyCode == 32  || event.keyCode == 46 
      || event.keyCode == 58 || event.keyCode == 57 || event.keyCode == 189) {
        return true;
      }
      return false;
    }


     /**
     * @description Permite (a-z A-Z á-ú ñÑ üÜ ',.) que se escriban numeros en el input (Usar en keypress)
     * @param event Evento del teclado
     * @return boolean
     * @date 14-05-2022
     * 
     */
      public typeName(event?: any): boolean {
        if ((event.key>='a' && event.key<='z')  || (event.key>='A' && event.key<='Z') ||  event.key=="ñ" ||  event.key=="Ñ" 
          || (event.key>='á' && event.key<='ú') || event.key>='ü'  || event.key>='Ü'  || event.key=="'"  || event.keyCode==32 
          ||  event.key=="." ||  event.key=="," || event.keyCode == 8 ||  event.keyCode == 32  || event.keyCode == 46  ){
          return true;
        }
        return false;
      }

    /**
     * @description Permite (0-9 a-z A-Z á-ú ñÑ üÜ ',.-_/:()%#º&$€£¥) que se escriban  en el input (Usar en keypress)
     * @param event Evento del teclado
     * @return boolean
     * @date 14-05-2022
     * 
     */
      public typeText(event?: any): boolean {      
        if ((event.key>='a'  && event.key<='z') || (event.key>='A' && event.key<='Z') || event.key=="ñ" || event.key=="Ñ" 
          || (event.key>='á' && event.key<='ú') || event.key=='ü' || event.key=='Ü' || event.key=="'" || isNaN(+event.key) 
          || event.key=="."  ||  event.key=="," || event.key=="&" ||  event.key=="_"|| event.key=="-" || event.key=="#"
          || event.key=="º"  ||  event.key=="$" || event.key=="(" || event.key==")" || event.key=="%" || event.key==' '
          || event.key==':'  ||event.key=='/'|| event.keyCode==8364 ||  event.keyCode==165 ||event.keyCode==163 
          || event.keyCode == 8 ||  event.keyCode == 32  || event.keyCode == 46 ){
          return true;
        }        
        return false;      
      }


      /**
     * @description Permite (0-9 a-z A-Z ñÑ .-_) que se escriban  en el input (Usar en keypress)
     * @param event Evento del teclado
     * @return boolean
     * @date 14-05-2022
     */
       public typeCode(event?: any): boolean {
        if ((event.key>='a'  && event.key<='z') || (event.key>='A' && event.key<='Z')  || event.key=="ñ" || event.key=="Ñ" 
          ||isNaN(+event.key) || event.key=="." ||  event.key=="_" || event.key=="-" || event.keyCode == 8 ||  event.keyCode == 32  || event.keyCode == 46 ){
          return true;
        }        
        return false;      
      }


    /**
     * @description Obtiene los sistemas activos asignados al usuario del token
     * @return Observable<MUsuarioSistema[]>
     * @author Carlos Albornoz
     */
    public getSistemas(): Observable<MUsuarioSistema[]> {
      return this.http.get<IUsuarioSistema[]>(`${this.URL}/queries/sss/sistemas`,
      { headers: this.getHttpHeaders() }).pipe(
        retry(3),
        map((rows: IUsuarioSistema[]) => (rows ?? []).map(e => new MUsuarioSistema(e))),
        catchError(this.handlerError)
      );
    }




 



 


   /**
     * @description Retorna los headers para hacer las peticiones
     * @params type: Tipo MIME permitido por defecto se toma application/json
     * @return HttpHeaders
     * @deprecated El consumidor autentica con `@sigespv5/sso` (interceptor Bearer + cookie).
     * @author Miguel Ramírez
     * @date-update: 15-06-2022 
     */
    public getHttpHeaders(type:string = 'application/json'): HttpHeaders { 
      if (!this.URL) {
        throw new Error('SigespService: URL no configurada');
      }
      if (!this.usuarioActivo?.token) {
        throw new Error('No hay sesión activa: falta el token del usuario');
      }
      const headers = new HttpHeaders({
        'Content-Type': type,
        'Authorization': `${this.usuarioActivo.token}`
      });
      return headers;
    }


    /**
     * @description Obtiene la URL base configurada
     * @return string
     * @deprecated Usa `environment.apiUrl`.
     * @author Miguel Ramírez
     */
    public getServer(): string {
      return this.URL;
    }


    /**
     * @description Muestra un sweetalert2 de éxito
     * @param message Mensaje que se va a mostrar
     * @return void
     * @date 22-11-2021
     */
       public showToastSuccessSwal(message: string): void {
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: message,  
        })
      }


      

     /**
     * @description Muestra un sweetalert2 de error
     * @param message Mensaje que se va a mostrar
     * @return void
     * @date 22-11-2021
     */
    public showToastErrorSwal(message: string): void {
      Swal.fire({
        icon: 'error',
        title: '¡Error!',
        text: message,  
             
      })
    }


    /**
     * @description Setea la URL base de las peticiones
     * @param url URL donde se van a realizar las peticiones
     * @return void
     * @deprecated Usa `environment.apiUrl`.
     * @author Miguel Ramírez
     */
    public setUrl(url: string): void {
      this.URL = url;
    }


    /**
     * @description Limpia la sesión y la URL del servicio
     * @return void
     */
    public clearSession(): void {
      this._usuarioActivo = null;
      this._url = '';
    }


    private handlerError(error: HttpErrorResponse): Observable<never> {
      return throwError('Ocurrió un error')
    }


       /**
       * @description Obtiene el Json Menu para el usuario del token segun su permisologia del Sistema
       * @param sistema Código del sistema (codsis, 3 caracteres)
       * @return Json data
       * @author Ing. Wilmer Briceno
       */
        public getJsonMenu(sistema:string){
          return this.http.get(`${this.URL}/queries/sss/menu?sistema=${encodeURIComponent(sistema)}`,
          { headers: this.getHttpHeaders() }).pipe(          
            map((res: any) => res)
          );
        
        }





  
        
   /**
    * @name EncryptData
    * @description Enscripta una expresion data
    * @author Ing. Wilmer Briceño
    */
    public EncryptData( expresion : string){
       return encryptAes(expresion, this.cryptoConfig);
    }

 
    /**
    * @name DecryptData
    * @description Desencripta una expresion data
    * @author Ing. Wilmer Briceño
    */
    public DecryptData( expresion : string){
       return decryptAes(expresion, this.cryptoConfig);
    }

 
 
    /**
    * @name getResponsePerfilToolbar
    * @description Metodo que obtiene una respuesta true o false basado en una estructura sring binanria segun 
    *              la posicion dada del toolbar. se pasa string binario que contiene 1 y 0 en representacion 
    *              de las propiestades administrador,consultar,ejecutar,imprimir etc ... cada posicion secuencial 
    *              si esta en 1 es true y 0 en false y devuleve el valor segun lo requiera el usuario:
    *              stringbinario : '1011' y posicion es 2, por tanto se tare 0 y es false que representa opcion consultar.
    *              Estructura string binario:
    *              Posición :
    *              0.  Administrador        6.  Descargar      12. Reversar aprobar      18. Reversar anular contabilizado
    *              1.  insertar             7.  Ejecutar       13. Anular.
    *              2.  Actualizar           8.  Enviar         14. reversar anular
    *              3.  consultar            9. Imprimir        15. contabilizar
    *              4.  Eliminar             10. Visible        16. reversar contabilizar
    *              5.  Anular               11. Aprobar        17. anular contabilizado       
    *                           
    * @author Ing. Wilmer Briceño
    */
     public getResponsePerfilToolbar( stringbinario : string, position : number ){
          let binario = stringbinario.substring(position,position+1) ;
          if (binario=="1"){
              return true; 
          }   
          return false; 
     }
}

/** Normaliza la URL base: sin espacios y sin barra final. */
function normalizeUrl(value: string): string {
  return String(value ?? '').trim().replace(/\/+$/, '');
}

