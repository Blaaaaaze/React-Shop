import { useEffect, useContext } from 'react';
import { API_URL } from '../../config';
import { Preloader } from './Preloader';
import { GoodsList } from './GoodsList';
import { Cart } from './Cart';
import { BasketList } from './BasketList';
import { Alert } from './Alert';

import { ShopContext } from '../context';

function Shop() {
  const {loading, isBasketShow, alertName, setGoods} = useContext(ShopContext)

  useEffect(function getGoods() {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setGoods(data.shop);
      });
  }, []);

  return (
    <main className="container content">
      <Cart />
      {loading ? (
        <Preloader />
      ) : (
        <GoodsList />
      )}
      {isBasketShow && (
        <BasketList />
      )}
      {
        alertName && <Alert />
      }
    </main>
  );
}

export { Shop };
