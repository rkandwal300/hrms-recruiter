import { useState } from 'react';
import {  Download, Eye, LayoutGrid, List, MapPin, Briefcase, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Toggle } from './ui/toggle';
import type{ Candidate } from './types';

interface ResumeResultsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  candidates: Candidate[];
  onViewDetails: (candidate: Candidate) => void;
}

export function ResumeResultsDrawer({
  isOpen,
  onClose,
  candidates,
  onViewDetails
}: Readonly<ResumeResultsDrawerProps>) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const getMatchColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600 bg-green-50';
    if (percentage >= 80) return 'text-blue-600 bg-blue-50';
    if (percentage >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const CandidateCard = ({ candidate }: { candidate: Candidate }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{candidate.name}</h3>
            <p className="text-gray-600">{candidate.role}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {candidate.location}
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {candidate.experience}y exp
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm font-semibold ${getMatchColor(candidate.matchPercentage)}`}>
              <Star className="w-3 h-3" />
              {candidate.matchPercentage}%
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Key Skills:</p>
          <div className="flex flex-wrap gap-1">
            {candidate.skills.slice(0, 4).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {candidate.skills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{candidate.skills.length - 4} more
              </Badge>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => onViewDetails(candidate)}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const CandidateListItem = ({ candidate }: { candidate: Candidate }) => (
    <div className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-2">
          <h3 className="font-semibold">{candidate.name}</h3>
          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getMatchColor(candidate.matchPercentage)}`}>
            <Star className="w-3 h-3" />
            {candidate.matchPercentage}%
          </div>
        </div>
        <p className="text-gray-600 mb-1">{candidate.role} • {candidate.experience}y exp</p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span>{candidate.location}</span>
          <span>{candidate.skills.slice(0, 3).join(', ')}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          onClick={() => onViewDetails(candidate)}
          variant="outline"
          size="sm"
        >
          <Eye className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[600px] sm:max-w-none">
        <SheetHeader className="pb-4">
          <div className="flex items-center justify-between">
            <SheetTitle>Matching Candidates ({candidates.length} found)</SheetTitle>
            <div className="flex items-center gap-2">
              <Toggle
                pressed={viewMode === 'grid'}
                onPressedChange={() => setViewMode('grid')}
                size="sm"
              >
                <LayoutGrid className="w-4 h-4" />
              </Toggle>
              <Toggle
                pressed={viewMode === 'list'}
                onPressedChange={() => setViewMode('list')}
                size="sm"
              >
                <List className="w-4 h-4" />
              </Toggle>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-120px)]">
          {viewMode === 'grid' ? (
            <div className="grid gap-4">
              {candidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {candidates.map((candidate) => (
                <CandidateListItem key={candidate.id} candidate={candidate} />
              ))}
            </div>
          )}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}