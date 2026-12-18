import { Button } from "@/components/ui/Button";

export default function MovieNotFound() {
  return (
    <main className="flex flex-col items-start gap-s p-s">
      <h1 className="text-3xl font-semibold">Filmen blev ikke fundet</h1>
      <Button href="/" variant="secondary">
        Til forsiden
      </Button>
    </main>
  );
}
