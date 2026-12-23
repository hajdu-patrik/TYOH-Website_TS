import Head from "next/head";
import Link from "next/link";

const NotFound: React.FC = () => {
  return (
    <>
      <Head>
        <title>Page not found | The Yard of Horror</title>
      </Head>
      <main className="shadowmobile | flex min-h-dvh items-start justify-center p-4 pt-[75vw] sm:pt-[27vw]">
        <div className="flex max-w-md flex-col items-center gap-4 rounded-2xl bg-[#342B22] px-6 py-8 text-center">
          <h1 className="text-2xl font-bold">Page not found</h1>
          <p>This grave is empty. The page you are looking for does not exist.</p>
          <Link href="/" className="flex min-h-11 items-center px-2 font-bold underline">
            Back to The Yard of Horror
          </Link>
        </div>
      </main>
    </>
  );
};

export default NotFound;
