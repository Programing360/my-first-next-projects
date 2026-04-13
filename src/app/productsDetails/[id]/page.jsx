import React from 'react';

const ProductDetailsPage = async ({ params }) => {
    const {id} = await params

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const data = await res.json();

    console.log(data);

    return (
        <div>
            <h2>Product Details: {id}</h2>
        </div>
    );
};

export default ProductDetailsPage;