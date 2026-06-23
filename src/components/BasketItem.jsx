import { useContext } from "react";
import { ShopContext } from "../context";

function BasketItem(props) {
    const {
        mainId,
        displayName,
        price,
        quantity,
    } = props;

    const {removeFromBasket, incQuantity, decQuantity} = useContext(ShopContext);


    return (
        <li className="collection-item">
            {displayName} <i className="material-icons basket-quantity" onClick={() => decQuantity(mainId)}>remove</i> x {quantity} <i className="material-icons basket-quantity" onClick={() => incQuantity(mainId)}>add</i> = {price.regularPrice * quantity} руб.
            <span href="#!" className="secondary-content">
                <i className="material-icons basket-delete" onClick={() => removeFromBasket(mainId)}>close</i>
            </span>
        </li>
    )
}

export {BasketItem};