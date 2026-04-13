import CartItem from '@/component/CartItem';

const homePage = async () => {

    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await res.json()
    // console.log(data);

    return (
        <div className='container mx-auto'>
            <h1>User Information</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                {
                    data.map(item => <CartItem key={item.id} cart={item}></CartItem>)
                }
            </div>
        </div>
    );
};

export default homePage;