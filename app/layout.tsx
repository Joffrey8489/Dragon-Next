
import "./globals.css";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import Head from "next/head";


export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body  className=" bg-black" >
        <Head>
          <link rel="shortcut icon" href="/logo.png" />
          <link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
/>
          <title>DB Next</title>
        </Head>
        <Navbar></Navbar>
        <main>  {children} </main>
        <Footer></Footer>
      </body>
    </html>
  );
}
