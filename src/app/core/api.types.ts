import { CompositeFilterDescriptor } from "@progress/kendo-data-query";

export interface SearchQueryParam {
    queryKey: string, // e.g. name.eq, name.contains etc.
    queryValue: string // strig value to filter
}
export interface Sort { 
    field: string, 
    dir?: string 
}

export function filterToQueryParam(fiter: CompositeFilterDescriptor): Array<SearchQueryParam> {
    let queryParams: SearchQueryParam[] =
        fiter.filters.map((item: any) => {
            let key = item.filters[0].field + "." + item.filters[0].operator;
            let value = item.filters[0].value;
            return { queryKey: key, queryValue: value };
        });
    return queryParams;
}