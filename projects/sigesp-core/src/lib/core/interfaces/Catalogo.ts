
export interface ICatalogo {
    columns: string[],
    dataSource: any[],
    title: string,
    idNomina?:number,
    cantidad?:number,
    columnNames?: string[],
    filterData:  filterData[]
}

export interface filterData{
    placeholder: string,
    property: string
}