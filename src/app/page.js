import CartItem from "@/component/CartItem";

export default async function Home() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await res.json()
    console.log(data);
  return (
    <div className="">
      <main >
         


        <div className='container mx-auto'>
            <h1 className="text-center text-4xl py-6 font-bold">User Information</h1>
            <div className='grid grid-cols-1 md:grid-cols-4 w-full mx-auto gap-5'>
                {
                    data.map(item => <CartItem key={item.id} cart={item}></CartItem>)
                }
            </div>
        </div>
        </main>
    </div>
  );
}
