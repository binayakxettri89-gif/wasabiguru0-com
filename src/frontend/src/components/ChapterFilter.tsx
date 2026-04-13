import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter } from "lucide-react";

interface ChapterFilterProps {
  chapters: string[];
  selected: string | null;
  onSelect: (chapter: string | null) => void;
  questionCounts?: Record<string, number>;
}

export function ChapterFilter({
  chapters,
  selected,
  onSelect,
  questionCounts = {},
}: ChapterFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
      <Select
        value={selected ?? "all"}
        onValueChange={(val) => onSelect(val === "all" ? null : val)}
      >
        <SelectTrigger
          className="w-full sm:w-72 bg-card border-border"
          data-ocid="chapter-filter"
        >
          <SelectValue placeholder="Filter by chapter…" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">
            <span className="flex items-center gap-2">
              All Chapters
              <Badge variant="secondary" className="text-xs ml-1">
                {Object.values(questionCounts).reduce((a, b) => a + b, 0) ||
                  "All"}
              </Badge>
            </span>
          </SelectItem>
          {chapters.map((chapter) => (
            <SelectItem key={chapter} value={chapter}>
              <span className="flex items-center gap-2 max-w-60 truncate">
                {chapter}
                {questionCounts[chapter] !== undefined && (
                  <Badge variant="outline" className="text-xs ml-1 shrink-0">
                    {questionCounts[chapter]}
                  </Badge>
                )}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
