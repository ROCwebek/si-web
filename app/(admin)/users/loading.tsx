import { LoadingMessage } from "@/components/ui/LoadingMessage";

export default function Loading() {
  return (
    <main className="p-s">
      <LoadingMessage>Indlæser brugere...</LoadingMessage>
    </main>
  );
}
