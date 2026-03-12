import Link from "next/link";
import Image from "next/image";
import styles from '../styles/Navbar.module.css'

export default function Navbar(){
    return(
<nav className="fixed top-0 left-0 w-full z-50 bg-black/40 text-white">


<div className="flex flex-col items-center py-3 md:hidden">
  <Image src="/logo.png" alt="logo" width={40} height={40} />
  <h1 className="mt-1 text-3xl font-semibold">Dragon Ball</h1>
</div>

<div className="hidden md:flex justify-between items-center px-10 py-3 text-xl">
  <div className="flex items-center gap-4">
    <Image src="/logo.png" alt="logo" width={40} height={40} />
    <h1 className="text-3xl">Dragon Ball</h1>
  </div>

  <ul className="flex gap-9">
    <li className={styles.list}><Link href="/">Home</Link></li>
    <li className={styles.list}><Link href="/pages/about">About</Link></li>
    <li className={styles.list}><Link href="/pages/products">Products</Link></li>
  </ul>
</div>


<ul className="fixed bottom-0 left-0 w-full 
               flex justify-around items-center 
               bg-black/80 py-3 text-sm 
               md:hidden border-t border-white/10">

  <li className={styles.list}>
  <p className="text-center items-center justify-center"><i className="fa-solid fa-house"></i></p>
    <Link href="/">Home</Link>

  </li>

  <li className={styles.list}>
  <p className="text-center items-center justify-center"><i className="fa-solid fa-user"></i></p>
    <Link href="/pages/about">About</Link>

  </li>

  <li className={styles.list}>
  <p className="text-center items-center justify-center"><i className="fa-solid text-white fa-cart-shopping"></i></p> 
    <Link href="/pages/products">Products</Link>
  </li>

</ul>

</nav>
    );

}