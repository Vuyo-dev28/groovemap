'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function MapLegend() {
  return (
    <Card className="bg-card/80 backdrop-blur-sm border-border/50">
      <CardHeader className="p-3">
        <CardTitle className="text-base">Map Legend</CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-0 text-sm space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-600 rounded-full" />
          <span>Venues</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full" />
          <span>Packed Tonight</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full" />
          <span>Your Location</span>
        </div>
      </CardContent>
    </Card>
  );
}
