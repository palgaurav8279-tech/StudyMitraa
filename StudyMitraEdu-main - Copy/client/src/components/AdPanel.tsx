import { Card, CardContent } from "@/components/ui/card";

export default function AdPanel() {
  const adSpaces = [
    { id: 1, title: "Advertisement 1" },
    { id: 2, title: "Advertisement 2" },
    { id: 3, title: "Advertisement 3" },
  ];

  return (
    <div className="hidden lg:block lg:w-[30%]">
      <div className="sticky top-20 space-y-6">
        {adSpaces.map((ad) => (
          <Card key={ad.id} className="overflow-hidden" data-testid={`ad-space-${ad.id}`}>
            <CardContent className="p-6">
              <div className="aspect-square bg-muted rounded-md flex items-center justify-center">
                <p className="text-muted-foreground text-sm">{ad.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
