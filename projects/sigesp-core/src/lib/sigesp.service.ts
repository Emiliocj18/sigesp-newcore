import { Inject, Injectable, Optional } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, firstValueFrom } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { AbstractControl, UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import { MUsuario } from './core/models/SSS/user.model';
import { MUsuarioSistema } from './core/models/SSS/sistema';
import { MConfigSSS } from './core/models/SSS/securityConfiguration.model';
import { MComponent } from './core/models/SSS/component.model';
import { MLog } from './core/models/SSS/log.model';
import { IConexion, IConexionDB } from './core/interfaces/Usuario';
import { IUsuarioSistema } from './core/interfaces/Sistema';
import { IResponse } from './core/interfaces/Response';
import { ICatalogo, filterData } from './core/interfaces/Catalogo';
import { SIGESP_CRYPTO_CONFIG, SigespCryptoConfig } from './core/tokens/sigesp-crypto.config';
import { decryptAes, encryptAes } from './core/crypto/aes-cipher';
import { CatalogoComponent } from './shared/components/catalogo/catalogo.component';
import { CatalogoDobleInputComponent } from './shared/components/catalogo-doble-input/catalogo-doble-input.component';
import { ConfirmComponent } from './shared/components/confirm/confirm.component';
import { TableSelectComponent } from './shared/components/table-select/table-select.component';

  @Injectable({
    providedIn: 'root'
  })
  export class SigespService {


    public usuarioActivo: MUsuario = null;

    public URL: string;

    public currentComponent: MComponent = null;

    public userMenu  = null;
 
    public ip_adress = '127.0.0.1';



  constructor(
    private http: HttpClient,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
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
     * @description Obtiene las configuraciones de Seguridad
     * @deprecated El backend Nest aún no expone `GET /queries/sss/config`.
     * @return Observable<IResponse>
     * @author Carlos Albornoz
     */
    public getConfigSSS(idEnterprise:number=0): Observable<IResponse> {

      return this.http.get<IResponse>(`${this.URL}/dao/sss/seguridad_config_dao.php?e=${idEnterprise}`,
      { headers: this.getHttpHeaders() }).pipe(
        retry(3),
        catchError(this.handlerError),
        map((resp: IResponse) => {
          if (resp.success) {
            resp.data = new MConfigSSS(resp.data)
          }
          return resp
        })
      );
    }


    /**
     * @description Obtiene los componentes (árbol de menú) del sistema
     * @deprecated El backend Nest aún no expone `GET /queries/sss/componentes`.
     */
    public getComponents(systemCode: string = null, permit: boolean): Observable<IResponse>{

      return this.http.get<IResponse>(
        `${this.URL}/dao/sss/componentes_dao.php?${systemCode ? `codsis=${systemCode}${
          permit ? `&permit=true` : ''
        }` : ''}`,
        { headers: this.getHttpHeaders() }
      ).pipe(
  
        map(res => {
          if (res.success) {
            res.data = res.data.map(e => new MComponent(e));
          }
          return res;
        })
      )
  
    }



  


    /**
     * @description Abre el dialog de checkks
     * @param columns Columnas que va a tener la tabla
     * @param title Título de la modal
     * @param dataSource Data que s eva a mostrar en la tabla
     */
    public openDialogMultiSelect(
      // columns: string[], 
      // title: string, 
      // dataSource: any[],
      // columnNames?: string[]
      columns: string[], 
      title: string, 
      dataSource: any[], 
      columnNames: string[] = null, 
      width: string = '1000px',
      options: {
        hasBackdrop?: boolean,
        disableClose?: boolean,
       // disableMasterToggle?: boolean
      } = {
        disableClose: false, 
        hasBackdrop: false, 
      //  disableMasterToggle: false
      }
    ): Promise<any[]> {
      let dialogRef = this.dialog.open(TableSelectComponent, {
        data: {
          title: title,
          columns: columns,
          dataSource: dataSource,
          columnNames,
         // disableMasterToggle: options.disableMasterToggle
        },
        width: width,
        maxHeight: '90vh',
        hasBackdrop: options.hasBackdrop,
        disableClose: options.disableClose
      });

      return firstValueFrom(dialogRef.afterClosed());
    }


    /**
     * @description Abre un dialog de confirmación
     * @param title Título de la modal de confirm
     * @param message Mensaje (opcional) para el ususario
     * @return Promise<boolean>
     * @author Miguel Ramírez
     */
    public openDialogConfirm(title: string, message?: string): Promise<boolean> {
      let dialogRef = this.dialog.open(ConfirmComponent, {
        data: {
          title: title,
          message: (message) ? message : null
        },
        width: '1000px',
        maxHeight: '90vh'
      });

      return firstValueFrom(dialogRef.afterClosed());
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
     * @description Abre una modal génerica
     * @param columns Columnas que va a tener la tabla
     * @param title Título del dialog
     * @param dataSource Data que se va a mostrar en la tabla
     * @return Promise<any>
     * @author Miguel Ramírez
     */
    public async openCatalogoGenerico(
      columns: string[], 
      title: string, 
      dataSource: any[], 
      columnNames: string[] = null, 
      width: string = '1000px',
      options: {
        hasBackdrop?: boolean,
        disableClose?: boolean
      } = {disableClose: false, hasBackdrop: false}
    ): Promise<any> {
      let dialogRef = this.dialog.open(CatalogoComponent, {
        data: {
          columns,
          title,
          dataSource,
          columnNames
        } as ICatalogo,
        width: width,
        maxHeight: '90vh',
        hasBackdrop: options.hasBackdrop ? options.hasBackdrop : false,
        disableClose: options.disableClose ? options.disableClose : false,
      });
      return firstValueFrom(dialogRef.afterClosed());
    }


    /**
     * @description Abre una modal génerica con 2 inputs
     * @param columns Columnas que va a tener la tabla
     * @param title Título del dialog
     * @param dataSource Data que se va a mostrar en la tabla
     * @return Promise<any>
     * @author Carlos Albornoz
     */
    public async openCatalogoDosInputs(
      columns: string[],
      title: string, 
      dataSource: any[], 
      filterData: filterData[],
      columnNames: string[] = null,
      width: string = "1000px"
    ): Promise<any> {
      let dialogRef = this.dialog.open(CatalogoDobleInputComponent, {
        data: {
          columns,
          title,
          dataSource,
          columnNames,
          filterData
        } as ICatalogo,
        width: width,
        maxHeight: '90vh'
      });
      return firstValueFrom(dialogRef.afterClosed());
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
     * @description Obtiene un Usuario segun su ID
     * @deprecated El backend Nest solo expone el listado `GET /queries/sss/usuarios`.
     * @return Observable<IResponse>
     * @author Carlos Albornoz
     */
    public getUserById(id: number): Observable<IResponse> {
      return this.http.get<IResponse>(`${this.URL}/dao/sss/usuario_dao.php?id=${id}`, 
      { headers: this.getHttpHeaders() }).pipe(
        retry(3),
        catchError(this.handlerError),
        map((res: any) => {
          if (res.success) {
            res.data = new MUsuario(res.data);
          }
          return res;
        })
      );
    }
 


    /**
     * @description Verifica un flag de permiso del componente actual
     * @deprecated El backend Nest aún no expone `GET /queries/sss/derechos`.
     */
    public userHasRights(column:'administrador' | 'insertar' | 'actualizar' | 'consultar' 
    | 'eliminar' | 'anular' |'descargar' | 'ejecutar' | 'imprimir' 
    | 'enviar' | 'visible'){

      return this.http.get<IResponse>(
        `${this.URL}/dao/sss/derechos_usuario_dao.php?idComponent=${
          this.currentComponent.id
        }&column=${column}`, 
        { headers: this.getHttpHeaders() }
      )

    }
 


   /**
     * @description Retorna los headers para hacer las peticiones
     * @params type: Tipo MIME permitido por defecto se toma application/json
     * @return HttpHeaders
     * @author Miguel Ramírez
     * @date-update: 15-06-2022 
     */
    public getHttpHeaders(type:string = 'application/json'): HttpHeaders { 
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
     * @description Obtiene el servidor guardado en el sessionStorage
     * @return string
     * @author Miguel Ramírez
     */
    public getServer(): string {
      return this.URL;
    }


    /**
     * @description Obtiene el usuario guardado en el sessionStorage
     * @return MUsuario
     * @author Miguel Ramírez
     */
    public async getUser() {
      let conexion: IConexion = await (sessionStorage.getItem('user')) ? JSON.parse(atob(sessionStorage.getItem('user'))) : null;
      //console.log(conexion)
      // debugger
      if (conexion) {
        this.usuarioActivo = new MUsuario(conexion.usuario);
        this.URL = conexion.servidor;
      }

    }


    /**
     * @description Muestra un toast de success
     * @param message Mensaje que se va a mostrar
     * @return void
     * @author Miguel Ramírez
     */
    public showToastSuccess(message: string): void {
      this.snackBar.open(message, 'Cerrar', {
        duration: 3000,
        panelClass: 'sigesp-snackbar-success',
        horizontalPosition: 'end',
        verticalPosition: 'top',
      });
    }


    /**
     * @description Muestra un toast de error
     * @param message Mensaje que se va a mostrar
     * @return void
     * @author Miguel Ramírez
     */
    public showToastError(message: string): void {
      this.snackBar.open(message, 'Cerrar', {
        duration: 5000,
        panelClass: 'sigesp-snackbar-error',
        horizontalPosition: 'end',
        verticalPosition: 'top',
      });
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
     * @description Guarda el usuario logueado en el SessionStorage
     * @param user Usuario que se va a guardar en el SessionStorage
     * @return void
     * @author Miguel Ramírez
     */
    public saveUser(data: IConexion): void {
      this.usuarioActivo = new MUsuario(data.usuario);
      this.URL = data.servidor;
      const session: IConexion = {
        servidor: data.servidor,
        usuario: { ...data.usuario, conexionDB: stripDbPassword(data.usuario.conexionDB) }
      };
      sessionStorage.setItem('user', btoa(JSON.stringify(session)));
    }


    /**
     * @description Sete a la url a la cual se le van a realizar peticiones al backEnd
     * @param url URl donde se van a realizar las peticiones
     * @return void
     * @author Miguel Ramírez
     */
    public setUrl(url: string): void {
      this.URL = url;
    }


    /**
     * @description Inicializa el servicio de sigesp
     * @return void
     * @author Miguel Ramírez
     */
    public init(): void {
      // Verificamos si hay un usuario en la sessionStorage, esto es necesario para recargar la página
      if (sessionStorage.getItem('user')) {
        // console.log(sessionStorage.getItem('user'))
        this.getUser();
      }
    }


    /**
     * @description Verifica si un usuario está logueado
     * @return Promise<boolean>
     * @author Miguel Ramírez
     */
    public async isLogged(): Promise<boolean> {
      return new Promise((resolve, reject) => {
        if (sessionStorage.getItem('user')) {
          resolve(true)
        } else {
          resolve(false)
        }
      })
    }


    private handlerError(error: HttpErrorResponse): Observable<never> {
      return throwError('Ocurrió un error')
    }


       /**
       * @description Obtiene el Json Menu para el usuario del token segun su permisologia del Sistema
       * @deprecated El backend resuelve el usuario desde el JWT; usa `getJsonMenu(sistema)`.
       * @return Json data
       * @author Ing. Wilmer Briceno
       */
          public getPerfilNoComponent(sistema:string){
            return this.getJsonMenu(sistema);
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
            map((res: any) => { 
               this.userMenu = res;
               return this.userMenu;
             })
          );
        
        }


         /**
      * @description Registra una entrada de auditoría
      * @deprecated El backend Nest aún no expone `POST /queries/sss/log`.
      * @return Json data
      * @author Ing. Wilmer Briceno
      */
      public log(body: MLog ){  

        return this.http.post(`${this.URL}/dao/sss/log_dao.php`, body , {
              headers: this.getHttpHeaders()
        }).pipe(  
          map((res: any) => {  
                  
              return res;
          })
        )
    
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


 /**
    * @description Obtiene el Ip del cliente
    * @return Json data
    * @author Ing. Wilmer Briceno
    */
  public getIPAddress(){  

    return this.http.get("http://api.ipify.org/?format=json") 
    .pipe(
      catchError((err) => {
        sessionStorage.setItem('ip_adress', '127.0.0.1');
        return throwError(err);    //Rethrow it back to component
      })
    );
    
  }

 /**
  * @description Obtiene el Ip del cliente
  * @return Json data
  * @author Ing. Wilmer Briceno
  */
  public setIpAdress(){
    this.getIPAddress().subscribe( (resp: any)   => {
         sessionStorage.setItem('ip_adress', resp.ip);
         this.ip_adress = resp.ip;
    });  
  }
 
 /**
  * @description Obtiene el Ip del cliente
  * @return Json data
  * @author Ing. Wilmer Briceno
  */
  public getIpAdress(){
    this.ip_adress = sessionStorage.getItem('ip_adress');  
  }
}

/**
 * Base64 no cifra: la contraseña de la conexión nunca debe persistirse en el
 * navegador. Solo se conserva la identidad y el token.
 */
function stripDbPassword(conexion: IConexionDB): IConexionDB {
  return conexion ? { ...conexion, password: '' } : conexion;
}
