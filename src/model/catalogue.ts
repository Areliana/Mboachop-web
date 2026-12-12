import { formatFcfa } from "../lib/money";

export type Money = number; // scalar Money: whole FCFA, never negative
export type Datetime = string; // scalar Datetime: "2026-10-05T07:30:00Z"
export type Portion = "SINGLE" | "DOUBLE" | "FAMILY";
export type MeasureUnit =
| "KILOGRAM"
| "GRAM"
| "LITRE"
| "PIECE"
| "BUNCH"
| "BASKET";

const UNIT_LABEL:Record< MeasureUnit, string>={
KILOGRAM:"kg",
GRAM:"g",
LITRE:"litre",
PIECE:"piece",
BUNCH:"bunch",
BASKET:"basket",
};

export function describeProduct(product : Product): string {
    const price = formatFcfa (product.priceFcfa);//commontobothmembers
    switch (product.type){
        case "Meal":{
            //hereproductisaMeal:portionandspicyexist
            const spicy= product.spicy ? ", spicy": "";
            return `${product.name} (${product.portion}${spicy}) :${price}`;
        }
        case "Produce":{
            //hereproductisaProduce: unitandoriginexist
            const from= product.origin === null ? "" : `, ${product.origin}`;
            const unit= UNIT_LABEL[product.unit];
            return `${product.name} (per${unit}${from}):${price}`;

        }
    }
}

//Product Interface in the SDL
interface Base{
    id: string;
    name:string;
    priceFcfa: Money;
    vendor_id:string;
    available:boolean;
    lastUpdated:Datetime;
}

export interface MealIngredient{
    ingredient_id: string;
    quantity: number;
    unit:MeasureUnit;
}

export interface Meal extends Base{
type:"Meal";
portion:Portion;
ingredients:MealIngredient[];
spicy: boolean;
servedHot:boolean;
}
export interface Produce extends Base{
type:"Produce";
unit:MeasureUnit;
origin: string |null; //maybenull
organic: boolean;
}
//union Product = Meal | Produce
export type Product = Meal | Produce;