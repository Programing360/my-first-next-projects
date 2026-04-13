import Link from "next/link";
import React from "react";

const CartItem = ({ cart }) => {
  const {title,id} = cart;
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          {/* <Image 
          src=''
          alt="">

          </Image> */}
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-end">
            <Link href={`/productsDetails/${id}`}><button className="btn btn-primary">Buy Now</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
