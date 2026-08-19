import Image from "next/image";
const image = {uri: 'https://legacy.reactjs.org/logo-og.png'};
export default function Home() {
  return (
    <App/>
  );
}

const App = () => (
  <div className="bg-no-repeat bg-cover bg-center bg-fixed flex flex-col flex-1 items-center justify-center font-sans">
    <Image
      src="/assets/images/goop.gif"
      alt=""
      fill
      unoptimized
      priority
      aria-hidden="true"
      className="object-cover object-center brightness-65 -z-10 [image-rendering:pixelated]"
    />
    <main className="flex flex-1 w-full flex-col items-center justify-between py-32 px-16">
      <div className="flex flex-1 gap-24 flex-col items-center gap-6 text-center ">
        <Image
          src="/assets/images/logo.svg"
          alt=""
          width={500}
          height={150}
          priority
          aria-hidden="true"
          className="[image-rendering:pixelated]"
        />
      </div>
      <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
        <a
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[200px]"
          href="https://xavier-pinsonneault.itch.io/moonless"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Free Demo
        </a>
      </div>
    </main>
  </div>
);