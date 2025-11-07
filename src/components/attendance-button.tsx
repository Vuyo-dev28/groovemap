"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Check } from 'lucide-react';

type AttendanceButtonProps = {
  initialCount: number;
};

export default function AttendanceButton({ initialCount }: AttendanceButtonProps) {
  const [isGoing, setIsGoing] = useState(false);
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    if (isGoing) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setIsGoing(!isGoing);
  };

  return (
    <Button 
      onClick={handleClick} 
      variant={isGoing ? 'secondary' : 'default'} 
      className="w-full bg-primary/90 hover:bg-primary"
    >
      {isGoing ? <Check className="mr-2 h-4 w-4" /> : <Users className="mr-2 h-4 w-4" />}
      <span>{isGoing ? "You're Going!" : "I'm Going"}</span>
      <span className="ml-auto bg-primary-foreground/20 text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">{count}</span>
    </Button>
  );
}
