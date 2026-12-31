import Link from "next/link";


export default function NotFound() {
    return (
      <main className="flex flex-col min-h-screen items-center justify-center gap-4">
         <h1 className="text-2xl leading-normal mb-6"> سلام بچه ها هنوز این صفحه رو نساختیم اش </h1>
         <h2 className="text-xl mb-6"> اما به لطف همراهی شما مشتری های خوبمون در حال ساخته :)</h2>
         <h3 className="text-base mb-12"> اگر درباره فروشگاه و صفحات در حال احداث پیشنهادی دارین از طریق لینک زیر باهامون درمیون بگذارین </h3>
         

         <Link href="/fa/about/contact">
              لییییینک
        </Link>
        
      </main>
    );
  }