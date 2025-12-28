import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen } from 'lucide-react';

export default function ExampleSelector({ examples, selectedExample, onExampleChange }) {
  return (
    <Card className="shadow-md w-full sm:w-auto">
      <CardContent className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-accent/10">
            <BookOpen className="w-4 h-4 text-accent" />
          </div>
          <Select value={selectedExample} onValueChange={onExampleChange}>
            <SelectTrigger className="w-full sm:w-[250px] border-none shadow-none focus:ring-0">
              <SelectValue placeholder="Select an example" />
            </SelectTrigger>
            <SelectContent>
              {examples.map((example) => (
                <SelectItem key={example.id} value={example.id}>
                  <div className="flex flex-col">
                    <span className="font-medium">{example.name}</span>
                    <span className="text-xs text-muted-foreground">{example.description}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}