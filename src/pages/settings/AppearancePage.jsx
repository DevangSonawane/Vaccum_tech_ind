import { Card, CardContent } from '@/components/ui/card';

export default function AppearancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Appearance</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Customize the look and feel of the app.
        </p>
      </div>

      <Card>
        <CardContent className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Surface Style</p>
            <p className="text-sm text-muted-foreground mt-1">
              Glassmorphism is enabled across the CRM by default.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-6">
            <p className="text-sm font-semibold text-foreground">Preview Card</p>
            <p className="text-sm text-muted-foreground mt-1">
              Switch modes to see the difference immediately.
            </p>
          </CardContent>
        </Card>
        <div className="glass-card rounded-xl px-5 py-4 mb-2 flex flex-col justify-between hover-lift">
          <p className="text-sm font-semibold text-foreground">Preview Panel</p>
          <p className="text-sm text-muted-foreground mt-1">
            Uses the same surface tokens as the rest of the UI.
          </p>
        </div>
      </div>
    </div>
  );
}
