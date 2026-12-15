

import Calendar from "@/app/components/calendar";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-blue-500">
      <main className="max-w-300 rounded-3xl border-5 border-black">
        <Calendar />
      </main>
    </div>
  );
}
