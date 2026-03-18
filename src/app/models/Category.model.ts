import Product from "./Product.model"

export default interface Category {
    id : number,
    name : string,
    description : string,
    products : Array<Product>
    image : string
}