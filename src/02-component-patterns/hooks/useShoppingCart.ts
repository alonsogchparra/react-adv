import { useState } from 'react';
import { Product, ProductInCart } from '../interfaces/interfaces';
import { products } from '../data/products';

export const useShoppingCart = () => {
  const [shoppingCart, setShoppingCart] = useState<{
    [key: string]: ProductInCart;
  }>({});

  const onProdcutCountChange = ({
    count,
    product,
  }: {
    count: number;
    product: Product;
  }) => {
    console.log({ count });

    setShoppingCart((oldShoppingCart) => {
      if (count === 0) {
        const { [product.id]: toDelete, ...rest } = oldShoppingCart;
        console.log('toDelete', toDelete);

        return { ...rest };
      }

      return {
        ...oldShoppingCart,
        [product.id]: { ...product, count },
      };
    });
  };

  return {
    products,
    shoppingCart,
    onProdcutCountChange,
  };
};
